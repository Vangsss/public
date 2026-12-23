"""Stage + analyse sound effects for review.

  python -m engine.sfx_ingest --source local   --from "/path/to/Sound Effects"
  python -m engine.sfx_ingest --source earshot --from library/sfx/inbox/earshot   (already in place)

* Never modifies the source folder: audio is COPIED into library/sfx/inbox/<source>/ (zips are extracted there).
* Dedupes by content hash across every source.
* Measures each file (duration, peak, loudness, attack, tail, brightness, loopability) and guesses a category.
* Appends entries with status "pending" to brain/sfx/catalog.json. Only the review UI changes status.
"""
import argparse, hashlib, json, re, shutil, subprocess, sys, tempfile, zipfile
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parent.parent
INBOX = ROOT / "library/sfx/inbox"
CATALOG = ROOT / "brain/sfx/catalog.json"
AUDIO = {".wav", ".mp3", ".aac", ".m4a", ".aif", ".aiff", ".flac", ".ogg"}

# keyword -> category (first match wins; order matters)
CATS = [
    ("riser", r"riser|rise|uplift|build ?up|swell|tension"),
    ("downer", r"downer|power ?down|drop ?down|fall|sweep ?down"),
    ("whoosh", r"whoo?sh|woosh|swoosh|swish|swipe|pass ?by|fly ?by|wind ?swish"),
    ("impact", r"impact|hit|boom|slam|punch|thud|braam|bram|crack|stomp|smash|kick"),
    ("glitch", r"glitch|stutter|digital|static|bit ?crush|error|malfunction|misfunction"),
    ("transition", r"transition|swell|reverse|rewind"),
    ("camera", r"camera|shutter|flash|focus|snap|photo|konika|polaroid"),
    ("ui", r"click|tap|pop|blip|beep|notification|alert|ui|button|select|toggle|ping|ding|success|error"),
    ("typing", r"typ(e|ing)|keyboard|keys?|typewriter"),
    ("mechanical", r"mech|gear|machine|servo|motor|ratchet|lock|clock|tick"),
    ("vehicle", r"car|engine|airplane|plane|jet|train|motorbike|vehicle|traffic"),
    ("phone", r"phone|ring(tone)?|vibrat|iphone|sms"),
    ("censor", r"censor|bleep"),
    ("ambience", r"ambien|atmos|room ?tone|city|forest|rain|wind|crowd|drone|scary ambience|bed"),
    ("foley", r"foot(step)?|door|cloth|paper|glass|ice|water|splash|hand|drop"),
    ("cartoon", r"cartoon|toon|boing|slide whistle|squeak|funny"),
    ("horror", r"scary|horror|creepy|jump ?scare|thunder"),
    ("music", r"logo|ident|intro|jingle|music|loop|stinger|musical"),
]

def sha1(p):
    h = hashlib.sha1()
    with open(p, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""): h.update(chunk)
    return h.hexdigest()

def load(p, sr=22050):
    """Decode anything with ffmpeg to mono float32."""
    # decode as stereo and average (ffmpeg's own -ac 1 downmix can sum channels and overstate peaks)
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-ac", "2", "-ar", str(sr), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).mean(axis=1), sr

def analyse(p):
    y, sr = load(p)
    if y.size == 0: return {"error": "empty"}
    dur = y.size / sr
    peak = float(np.max(np.abs(y)) + 1e-12)
    hop = 512
    frames = np.lib.stride_tricks.sliding_window_view(np.pad(y, (0, hop)), hop)[::hop]
    rms = np.sqrt((frames ** 2).mean(axis=1) + 1e-12)
    rms_db = 20 * np.log10(rms + 1e-12)
    pk_i = int(np.argmax(rms))
    loud_db = float(20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-12))
    thresh = rms.max() * 0.1
    above = np.where(rms > thresh)[0]
    onset_s = float(above[0] * hop / sr) if above.size else 0.0
    end_s = float(above[-1] * hop / sr) if above.size else dur
    spec = np.abs(np.fft.rfft(y[: min(y.size, sr * 10)] * np.hanning(min(y.size, sr * 10))))
    freqs = np.fft.rfftfreq(min(y.size, sr * 10), 1 / sr)
    centroid = float((spec * freqs).sum() / (spec.sum() + 1e-12))
    # shape: does energy rise to the end (riser), hit early and decay (impact), or stay flat (ambience/loop)?
    thirds = [float(rms[i * len(rms) // 3:(i + 1) * len(rms) // 3].mean() + 1e-12) for i in range(3)] if len(rms) >= 3 else [1, 1, 1]
    shape = ("rising" if thirds[2] > thirds[0] * 2 else
             "decaying" if thirds[0] > thirds[2] * 2 else "sustained")
    edge = int(sr * 0.05)
    loopable = bool(dur > 2 and np.abs(y[:edge]).mean() > 0.3 * np.abs(y).mean() and np.abs(y[-edge:]).mean() > 0.3 * np.abs(y).mean())
    return dict(duration_s=round(dur, 3), peak_dbfs=round(20 * np.log10(peak), 2), rms_dbfs=round(loud_db, 2),
                loudest_at_s=round(pk_i * hop / sr, 3), onset_s=round(onset_s, 3), tail_s=round(max(dur - end_s, 0), 3),
                brightness_hz=int(centroid), shape=shape, loopable=loopable,
                dynamic_range_db=round(float(np.percentile(rms_db, 95) - np.percentile(rms_db, 10)), 1))

def guess_category(name, a):
    n = name.lower().replace("_", " ").replace("-", " ")
    for cat, rx in CATS:
        if re.search(rx, n): return cat, "filename"
    if not a or "duration_s" not in a: return "unknown", "none"
    d, sh = a["duration_s"], a["shape"]
    if d > 8: return ("ambience" if sh == "sustained" else "music"), "audio"
    if sh == "rising": return "riser", "audio"
    if sh == "decaying" and a["onset_s"] < 0.1: return ("impact" if a["brightness_hz"] < 2500 else "ui" if d < 0.6 else "impact"), "audio"
    if d < 0.6: return "ui", "audio"
    return "whoosh" if a["brightness_hz"] > 1500 else "impact", "audio"

def load_catalog():
    return json.loads(CATALOG.read_text()) if CATALOG.exists() else {"items": []}

def save_catalog(cat):
    CATALOG.parent.mkdir(parents=True, exist_ok=True)
    tmp = CATALOG.with_suffix(".tmp"); tmp.write_text(json.dumps(cat, indent=1, ensure_ascii=False)); tmp.replace(CATALOG)

def stage(source, src):
    """Copy audio (and zip contents) from src into the inbox; returns [(staged_path, original_path)]."""
    dest = INBOX / source
    out = []
    if src.resolve() == dest.resolve():
        return [(p, str(p)) for p in sorted(dest.rglob("*")) if p.suffix.lower() in AUDIO]
    for p in sorted(src.rglob("*")):
        if p.name.startswith(".") or "__MACOSX" in p.parts: continue
        rel = p.relative_to(src)
        if p.suffix.lower() in AUDIO:
            t = dest / rel; t.parent.mkdir(parents=True, exist_ok=True)
            if not t.exists(): shutil.copy2(p, t)
            out.append((t, str(p)))
        elif p.suffix.lower() == ".zip":
            with zipfile.ZipFile(p) as z:
                for m in z.infolist():
                    mp = Path(m.filename)
                    if m.is_dir() or mp.suffix.lower() not in AUDIO or "__MACOSX" in mp.parts or ".." in mp.parts: continue
                    t = dest / rel.with_suffix("") / mp; t.parent.mkdir(parents=True, exist_ok=True)
                    if not t.exists(): t.write_bytes(z.read(m))
                    out.append((t, f"{p}::{m.filename}"))
    return out

def reanalyse():
    """Re-measure every catalog entry in place (keeps status, category, notes)."""
    import concurrent.futures as cf
    snap = load_catalog()["items"]
    def one(it):
        p = ROOT / it["path"]
        try: return it["id"], analyse(p) if p.exists() else None
        except Exception as e: return it["id"], {"error": str(e)[:200]}
    with cf.ThreadPoolExecutor(8) as ex: res = dict(ex.map(one, snap))
    cat = load_catalog()          # re-read so review decisions made meanwhile are kept
    for it in cat["items"]:
        if res.get(it["id"]): it["analysis"] = res[it["id"]]
    save_catalog(cat); print(f"re-analysed {len(res)} items")

def main():
    if sys.argv[1:2] == ["--reanalyse"]: return reanalyse()
    ap = argparse.ArgumentParser()
    ap.add_argument("--source", required=True, help="label: local, earshot, kenney, sonniss-2024 ...")
    ap.add_argument("--from", dest="src", required=True)
    ap.add_argument("--licence", default="unknown")
    ap.add_argument("--meta", help="optional JSON file {filename_stem: {description, tags}}")
    a = ap.parse_args()
    src = Path(a.src).expanduser()
    if not src.is_absolute(): src = ROOT / src
    meta = json.loads(Path(a.meta).read_text()) if a.meta else {}
    cat = load_catalog()
    known = {it["sha1"]: it for it in cat["items"]}
    staged = stage(a.source, src)
    added = dup = 0
    for i, (p, orig) in enumerate(staged):
        h = sha1(p)
        if h in known:
            known[h].setdefault("also_at", []); 
            if orig not in known[h]["also_at"] and orig != known[h]["original"]: known[h]["also_at"].append(orig)
            if p.resolve() != (ROOT / known[h]["path"]).resolve(): p.unlink(missing_ok=True)
            dup += 1; continue
        try: an = analyse(p)
        except Exception as e: an = {"error": str(e)[:200]}
        c, why = guess_category(p.stem, an)
        m = meta.get(p.stem, {})
        it = dict(id=h[:12], sha1=h, source=a.source, licence=a.licence, name=p.stem, path=str(p.relative_to(ROOT)),
                  original=orig, category=c, category_from=why, tags=m.get("tags", []), description=m.get("description", ""),
                  analysis=an, status="pending", notes="")
        cat["items"].append(it); known[h] = it; added += 1
        if i % 50 == 0: print(f"  {i}/{len(staged)}", file=sys.stderr); save_catalog(cat)
    save_catalog(cat)
    print(f"{a.source}: {len(staged)} files staged, {added} new, {dup} duplicates skipped; catalog now {len(cat['items'])}")

if __name__ == "__main__":
    main()
