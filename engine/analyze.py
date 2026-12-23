"""Raw-footage analysis for step 1: what is in every clip, how good it is, and which takes belong together.

  .venv/bin/python -m engine.analyze <project> [--clips C001,C004] [--force]
  (also: `engine import <p> <paths> --transcribe --analyze`, or Import in Studio)

All local, nothing uploaded (see brain/plugins.md, "Footage analysis", for why these tools):
  shots     PySceneDetect AdaptiveDetector: cut points, one keyframe per shot (cache/keyframes/<clip>/)
  people    Apple Vision (on-device): faces per keyframe, the biggest face's height -> shot size (close / medium / wide)
  looks     Apple Vision aesthetics score (-1..1, macOS 15+) and its "utility" flag (screenshots, documents, screen recordings)
  quality   OpenCV: blur (Laplacian variance), exposure (mean luma, clipped highlights, crushed shadows),
            camera motion and shake (phase correlation between frames 1/4 s apart)
  speech    the whisper word timings when the clip is transcribed (speech share, pauses, filler words, restarts);
            otherwise faster-whisper's VAD (speech share and pauses)
  takes     clips that say the same lines (transcripts) or look the same (keyframe hash) form a take group; the
            suggested best take is the most complete, cleanest one (the step-1 agent confirms it and says why)
Writes 01-setup/analysis.json (everything) and, per clip in footage.json, `analysis` (the summary) plus a contact sheet
01-setup/sheets/<clip>.jpg that the agent looks at to write `label` and `notes`. The user's own labels are never overwritten.
"""
import argparse, difflib, json, math, os, re, subprocess, sys, time
from pathlib import Path
os.environ.setdefault("OPENCV_LOG_LEVEL", "ERROR")
import cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FILLERS = {"um", "uh", "uhm", "erm", "er", "ah", "eh", "hmm", "mm", "like", "basically", "actually",   # en
           "nu", "tipo", "žinai", "zinai", "ee", "ėė", "aa", "mmm", "kaip", "va", "taigi", "šiaip"}        # lt (common ones)
VIDEO = {".mp4", ".mov", ".m4v", ".mkv", ".avi", ".mxf", ".webm", ".mts", ".m2ts", ".3gp"}

def say(*a): print(*a, flush=True)

# ---------------- Apple Vision ----------------
try:
    import Vision
    from Foundation import NSURL
    HAVE_VISION = True
except Exception:
    HAVE_VISION = False

def vision(path):
    """faces [(x, y, w, h) normalized], aesthetics (score, utility) for one image"""
    if not HAVE_VISION: return {"faces": [], "aesthetic": None, "utility": None}
    h = Vision.VNImageRequestHandler.alloc().initWithURL_options_(NSURL.fileURLWithPath_(str(path)), None)
    fr = Vision.VNDetectFaceRectanglesRequest.alloc().init(); reqs = [fr]
    ae = Vision.VNCalculateImageAestheticsScoresRequest.alloc().init() if hasattr(Vision, "VNCalculateImageAestheticsScoresRequest") else None
    if ae: reqs.append(ae)
    ok, _ = h.performRequests_error_(reqs, None)
    faces = []
    for r in (fr.results() or []) if ok else []:
        b = r.boundingBox(); faces.append((round(b.origin.x, 3), round(b.origin.y, 3), round(b.size.width, 3), round(b.size.height, 3)))
    score = util = None
    if ae and ok and ae.results():
        o = ae.results()[0]; score = round(float(o.overallScore()), 3); util = bool(o.isUtility())
    return {"faces": faces, "aesthetic": score, "utility": util}

def shot_size(faces):
    if not faces: return "no face"
    h = max(f[3] for f in faces)
    return "close-up" if h >= 0.30 else "medium" if h >= 0.12 else "wide"

# ---------------- frames ----------------
def grab(cap, t, fps):
    cap.set(cv2.CAP_PROP_POS_FRAMES, max(0, int(t * fps)))
    ok, fr = cap.read()
    return fr if ok else None

def small_gray(fr, w=320):
    g = cv2.cvtColor(fr, cv2.COLOR_BGR2GRAY); return cv2.resize(g, (w, max(1, int(g.shape[0] * w / g.shape[1]))))

def frame_quality(fr):
    g = cv2.cvtColor(fr, cv2.COLOR_BGR2GRAY); g = cv2.resize(g, (640, max(1, int(g.shape[0] * 640 / g.shape[1]))))
    return {"blur": round(float(cv2.Laplacian(g, cv2.CV_64F).var()), 1), "luma": round(float(g.mean()), 1),
            "clip_hi": round(float((g >= 250).mean()), 3), "clip_lo": round(float((g <= 5).mean()), 3)}

def dhash(fr):
    g = cv2.resize(cv2.cvtColor(fr, cv2.COLOR_BGR2GRAY), (9, 8)); return int("".join("1" if b else "0" for b in (g[:, 1:] > g[:, :-1]).flatten()), 2)

def motion(cap, s, e, fps):
    """mean camera motion (px per 1/4 s on a 320 px frame) and shake (how much that motion jitters)"""
    ts = np.arange(s + 0.05, max(s + 0.1, e - 0.05), 0.25)[:40]
    prev = None; shifts = []
    for t in ts:
        fr = grab(cap, t, fps)
        if fr is None: break
        g = np.float32(small_gray(fr))
        if prev is not None:
            (dx, dy), _ = cv2.phaseCorrelate(prev, g); shifts.append((dx, dy))
        prev = g
    if len(shifts) < 2 or (prev is not None and prev.std() < 2): return 0.0, 0.0     # a flat (black) frame has no motion to measure
    a = np.array(shifts); mag = np.hypot(a[:, 0], a[:, 1])
    jitter = np.hypot(*np.diff(a, axis=0).T)
    return round(float(mag.mean()), 2), round(float(np.median(jitter)), 2)

# ---------------- speech ----------------
def speech_from_transcript(tr, dur):
    words = [w for s in tr.get("segments", []) for w in s.get("words", [])]
    if not words: return {"speech": 0.0, "words": 0, "text": ""}
    spoken = sum(max(0, w["e"] - w["s"]) for w in words)
    gaps = [(round(a["e"], 2), round(b["s"], 2)) for a, b in zip(words, words[1:]) if b["s"] - a["e"] >= 1.0]
    toks = [re.sub(r"[^\w]", "", w["w"].lower()) for w in words]
    fillers = sum(1 for t in toks if t in FILLERS)
    restarts = sum(1 for a, b in zip(toks, toks[1:]) if a and a == b) + sum(1 for w in words if w["w"].strip().endswith("-"))
    text = " ".join(s.get("text", "") for s in tr.get("segments", [])).strip()
    return {"speech": round(min(1, spoken / max(dur, 0.1)), 3), "words": len(words), "pauses": gaps[:30], "fillers": fillers,
            "restarts": restarts, "lang": tr.get("language"), "text": text[:4000], "first": text[:120]}

def speech_from_vad(path, dur):
    try:
        from faster_whisper.audio import decode_audio
        from faster_whisper.vad import get_speech_timestamps, VadOptions
        audio = decode_audio(str(path), sampling_rate=16000)
        segs = get_speech_timestamps(audio, VadOptions(min_silence_duration_ms=700))
    except Exception as e:
        return {"speech": None, "error": str(e)[:120]}
    spoken = sum(s["end"] - s["start"] for s in segs) / 16000
    gaps = [(round(a["end"] / 16000, 2), round(b["start"] / 16000, 2)) for a, b in zip(segs, segs[1:]) if (b["start"] - a["end"]) / 16000 >= 1.0]
    return {"speech": round(min(1, spoken / max(dur, 0.1)), 3), "pauses": gaps[:30], "vad_only": True}

# ---------------- one clip ----------------
def shots(path, dur):
    try:
        from scenedetect import detect, AdaptiveDetector
        sc = detect(str(path), AdaptiveDetector(), show_progress=False)
        out = [(round(a.seconds, 3), round(b.seconds, 3)) for a, b in sc]
    except Exception:
        out = []
    return out or [(0.0, round(dur, 3))]

def analyse_clip(d, c, force=False):
    path = d / c["file"]; cid = c["id"]
    dur = float(c.get("duration") or 0)
    kd = d / "cache/keyframes" / cid; kd.mkdir(parents=True, exist_ok=True)
    is_video = c.get("width") or path.suffix.lower() in VIDEO
    res = {"id": cid, "duration": dur, "t": time.strftime("%Y-%m-%dT%H:%M:%S")}
    if is_video:
        cap = cv2.VideoCapture(str(path)); fps = cap.get(cv2.CAP_PROP_FPS) or float(c.get("fps") or 30)
        if not dur: dur = (cap.get(cv2.CAP_PROP_FRAME_COUNT) or 0) / fps; res["duration"] = round(dur, 3)
        sh = []
        for i, (s, e) in enumerate(shots(path, dur)[:80]):
            mid = s + (e - s) / 2; fr = grab(cap, mid, fps)
            if fr is None: continue
            kf = kd / f"s{i + 1:03d}.jpg"; cv2.imwrite(str(kf), cv2.resize(fr, (640, max(1, int(fr.shape[0] * 640 / fr.shape[1])))), [cv2.IMWRITE_JPEG_QUALITY, 82])
            q = frame_quality(fr); v = vision(kf); mv, shake = motion(cap, s, e, fps)
            sh.append({"n": i + 1, "start": s, "end": e, "keyframe": str(kf.relative_to(d)), **q, "faces": len(v["faces"]),
                       "face_h": max((f[3] for f in v["faces"]), default=0), "size": shot_size(v["faces"]), "aesthetic": v["aesthetic"],
                       "utility": v["utility"], "motion": mv, "shake": shake, "hash": dhash(fr)})
        cap.release(); res["shots"] = sh
    tr_path = d / (c.get("transcript") or f"cache/transcripts/{cid}.json")
    if tr_path.exists(): res["speech"] = speech_from_transcript(json.loads(tr_path.read_text()), dur or 1)
    elif c.get("acodec"): res["speech"] = speech_from_vad(path, dur or 1)
    else: res["speech"] = {"speech": 0.0, "no_audio": True}
    summarise(res, c)
    return res

def summarise(r, c):
    sh = r.get("shots") or []; sp = r.get("speech") or {}
    flags = []
    if sh:
        blur = np.median([s["blur"] for s in sh]); luma = np.median([s["luma"] for s in sh])
        if blur < 40: flags.append("soft / out of focus")
        if luma < 45: flags.append("underexposed")
        if luma > 200: flags.append("overexposed")
        if max(s["clip_hi"] for s in sh) > 0.08: flags.append("clipped highlights")
        if max(s["clip_lo"] for s in sh) > 0.25: flags.append("crushed shadows")
        if np.median([s["shake"] for s in sh]) > 2.5: flags.append("shaky")
    if (c.get("fps_mode") == "vfr") or (c.get("r_frame_rate") and c.get("avg_frame_rate") and c["r_frame_rate"] != c["avg_frame_rate"]): flags.append("variable frame rate: convert to CFR")
    if sp.get("fillers", 0) >= 4: flags.append(f"{sp['fillers']} filler words")
    if sp.get("restarts", 0) >= 2: flags.append(f"{sp['restarts']} restarts")
    faces = [s for s in sh if s["faces"]]; util = [s for s in sh if s.get("utility")]
    sizes = {}
    for s in sh: sizes[s["size"]] = sizes.get(s["size"], 0) + round(s["end"] - s["start"], 2)
    speech = sp.get("speech") or 0
    black = bool(sh) and np.median([s["luma"] for s in sh]) < 3
    if black: flags = [f for f in flags if f not in ("soft / out of focus", "underexposed", "crushed shadows", "shaky")] + ["black picture"]
    if not sh or black: guess, why = ("VO" if speech > 0.4 else "music / audio"), "audio only" if not sh else "the picture is black: treat it as audio"
    elif util and len(util) >= len(sh) / 2 and not faces: guess, why = "screen-rec", "Apple Vision marks the frames as utility (screen / document)"
    elif speech >= 0.35 and len(faces) >= len(sh) / 2: guess, why = "A-roll", f"a face in {len(faces)}/{len(sh)} shots and speech {int(speech * 100)}% of the time"
    elif speech >= 0.5: guess, why = "A-roll (voice)", f"speech {int(speech * 100)}% of the time, no steady face"
    else: guess, why = "B-roll", f"speech {int(speech * 100)}%, {len(sh)} shot(s), mostly {max(sizes, key=sizes.get) if sizes else '-'}"
    aes = [s["aesthetic"] for s in sh if s.get("aesthetic") is not None]
    quality = 1.0
    if sh:
        quality = min(1.0, np.median([s["blur"] for s in sh]) / 150) * 0.4 + (1 - min(1, np.median([s["shake"] for s in sh]) / 5)) * 0.3 \
            + ((np.mean(aes) + 1) / 2 if aes else 0.5) * 0.3
    r["summary"] = {"label_guess": guess, "why": why, "flags": flags, "shots": len(sh), "sizes": sizes, "faces_in": f"{len(faces)}/{len(sh)}",
                    "speech": speech, "aesthetic": round(float(np.mean(aes)), 3) if aes else None, "quality": round(float(quality), 3),
                    "first_words": sp.get("first", "")}

# ---------------- take groups ----------------
def norm_words(t): return re.sub(r"[^\w\s]", "", (t or "").lower()).split()

def group_takes(results):
    ids = list(results); parent = {i: i for i in ids}
    def find(x):
        while parent[x] != x: parent[x] = parent[parent[x]]; x = parent[x]
        return x
    for i, a in enumerate(ids):
        for b in ids[i + 1:]:
            ra, rb = results[a], results[b]
            wa, wb = norm_words(ra["speech"].get("text")), norm_words(rb["speech"].get("text"))
            same_text = len(wa) >= 6 and len(wb) >= 6 and difflib.SequenceMatcher(None, wa, wb).ratio() >= 0.55
            ha = [s["hash"] for s in ra.get("shots", [])]; hb = [s["hash"] for s in rb.get("shots", [])]
            same_look = bool(ha and hb) and min(bin(x ^ y).count("1") for x in ha[:6] for y in hb[:6]) <= 8 and not (wa or wb)
            if same_text or same_look: parent[find(a)] = find(b)
    groups = {}
    for i in ids: groups.setdefault(find(i), []).append(i)
    out = []; n = 0
    for members in groups.values():
        if len(members) < 2: continue
        n += 1; gid = f"G{n}"
        def score(cid):
            r = results[cid]; sp = r["speech"]; words = sp.get("words") or 0
            longest = max((results[m]["speech"].get("words") or 0) for m in members) or 1
            return (words / longest) * 0.45 + r["summary"]["quality"] * 0.4 - min(0.3, 0.05 * (sp.get("fillers", 0) + 2 * sp.get("restarts", 0))) + 0.15
        ranked = sorted(members, key=score, reverse=True)
        for m in members: results[m]["summary"].update(group=gid, take_rank=ranked.index(m) + 1, take_of=len(members))
        out.append({"group": gid, "clips": ranked, "suggested_best": ranked[0], "scores": {m: round(score(m), 3) for m in ranked},
                    "kind": "same lines" if any(results[m]["speech"].get("words") for m in members) else "same setup"})
    return out

# ---------------- contact sheets ----------------
def sheet(d, r, c):
    sh = r.get("shots") or []
    if not sh: return None
    pick = sh if len(sh) <= 12 else [sh[int(i * (len(sh) - 1) / 11)] for i in range(12)]
    W, cols = 320, min(4, len(pick)); thumbs = []
    for s in pick:
        im = Image.open(d / s["keyframe"]).convert("RGB"); im = im.resize((W, int(im.height * W / im.width))); thumbs.append((im, s))
    H = max(t[0].height for t in thumbs); rows = math.ceil(len(thumbs) / cols); head = 34
    out = Image.new("RGB", (cols * W + (cols + 1) * 4, head + rows * (H + 22) + 4), (16, 16, 18)); dr = ImageDraw.Draw(out)
    try: f = ImageFont.truetype("/System/Library/Fonts/SFNS.ttf", 15); fs = ImageFont.truetype("/System/Library/Fonts/SFNS.ttf", 12)
    except Exception: f = fs = ImageFont.load_default()
    sm = r["summary"]
    dr.text((8, 8), f"{c['id']}  {Path(c['source']).name}  ·  {r['duration']:.1f}s  ·  {sm['label_guess']}  ·  {', '.join(sm['flags'][:3]) or 'no flags'}", fill=(235, 235, 235), font=f)
    for k, (im, s) in enumerate(thumbs):
        x = 4 + (k % cols) * (W + 4); y = head + (k // cols) * (H + 22)
        out.paste(im, (x, y))
        dr.text((x + 4, y + H + 4), f"{s['start']:.1f}s  {s['size']}  blur {s['blur']:.0f}" + (f"  ae {s['aesthetic']:+.2f}" if s.get('aesthetic') is not None else ""), fill=(170, 170, 175), font=fs)
    p = d / "01-setup/sheets" / f"{c['id']}.jpg"; p.parent.mkdir(parents=True, exist_ok=True); out.save(p, quality=84)
    return str(p.relative_to(d))

# ---------------- project ----------------
def analyse(project, only=None, force=False):
    d = ROOT / "projects" / project; fj = d / "01-setup/footage.json"
    reg = json.loads(fj.read_text()); af = d / "01-setup/analysis.json"
    allr = json.loads(af.read_text()).get("clips", {}) if af.exists() else {}
    clips = [c for c in reg["clips"] if not only or c["id"] in only]
    say(f"Analysing {len(clips)} clip(s) of {project}" + ("" if HAVE_VISION else " (Apple Vision missing: no faces or aesthetics)"))
    for c in clips:
        if c["id"] in allr and not force and allr[c["id"]].get("shots") is not None: say(f"  {c['id']} done before (--force to redo)"); continue
        t0 = time.time(); r = analyse_clip(d, c, force); allr[c["id"]] = r
        say(f"  {c['id']}  {r['summary']['label_guess']:14} {r['summary']['shots']:>3} shots  speech {int((r['summary']['speech'] or 0) * 100):>3}%  "
            f"{', '.join(r['summary']['flags']) or 'clean'}  ({time.time() - t0:.1f}s)")
    groups = group_takes(allr)
    for c in reg["clips"]:
        r = allr.get(c["id"])
        if not r: continue
        r["summary"]["sheet"] = sheet(d, r, c)
        c["analysis"] = r["summary"]
        if not c.get("label"): c["label_guess"] = r["summary"]["label_guess"]
    fj.write_text(json.dumps(reg, indent=1, ensure_ascii=False))
    af.write_text(json.dumps({"t": time.strftime("%Y-%m-%dT%H:%M:%S"), "clips": allr, "take_groups": groups,
                              "tools": {"vision": HAVE_VISION, "shots": "PySceneDetect AdaptiveDetector", "speech": "whisper words / faster-whisper VAD"}}, indent=1, ensure_ascii=False))
    for g in groups: say(f"  take group {g['group']} ({g['kind']}): {', '.join(g['clips'])} -> suggested best {g['suggested_best']}")
    say(f"Wrote {af.relative_to(ROOT)} and the contact sheets in 01-setup/sheets/")

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("project"); ap.add_argument("--clips", default=""); ap.add_argument("--force", action="store_true")
    a = ap.parse_args()
    analyse(a.project, set(x for x in a.clips.split(",") if x) or None, a.force)

if __name__ == "__main__":
    main()
