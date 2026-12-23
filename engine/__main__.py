"""Video editing engine CLI.  Run:  .venv/bin/python -m engine <command> ...

  new <name> [--template T] [--format 16:9|9:16|1:1]   create a project
  list                                                  list projects
  import <project> <paths...> [--copy] [--transcribe]   register raw footage (symlinks by default)
  transcribe <project> [--model small]                  word-level transcripts (faster-whisper)
  status <project>                                      where the project is in the 7 steps
  propose <project>                                     snapshot the current step's work as Claude's proposal
  approve <project> [--why "..."]                       approve the current step, learn from your changes, unlock next
  revise <project> --why "..."                          send the current step back with feedback (logged)
  reopen <project> --to <step> --why "..."              go back to an approved step and redo it and every later one
  learn                                                 print what the brain has learned so far

Agent: .venv/bin/python -m engine.agent <project> runs the current step with Claude Code, proposes, and stops.
Studio: .venv/bin/python -m engine.studio  ->  http://localhost:8765  (the whole brain + pipeline in one UI)
"""
import argparse, difflib, json, os, shutil, subprocess, sys, time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PROJECTS = ROOT / "projects"
LEARN = ROOT / "brain/learning"
STEPS = [
    ("01-setup", "Setup", ["footage.json"]),
    ("02-rough-cut", "Rough cut", ["edl.json", "notes.md"]),
    ("03-storyboard", "Storyboard", ["storyboard.md"]),
    ("04-edit", "Edit", ["edit/index.html", "edl.json"]),
    ("05-vfx", "VFX", ["vfx.md"]),
    ("06-sound", "Sound", ["sound.json"]),
    ("07-final", "Final render", ["render.json"]),
]
MEDIA = {".mp4", ".mov", ".m4v", ".mkv", ".mxf", ".avi", ".webm", ".wav", ".mp3", ".m4a", ".aac", ".png", ".jpg", ".jpeg", ".heic"}
now = lambda: time.strftime("%Y-%m-%dT%H:%M:%S")

def pdir(name): 
    d = PROJECTS / name
    if not (d / "project.json").exists(): sys.exit(f"no project '{name}'. Run: python -m engine list")
    return d

def load(d): return json.loads((d / "project.json").read_text())
def save(d, p): (d / "project.json").write_text(json.dumps(p, indent=1, ensure_ascii=False))

def current(p):
    return next((s for s in p["steps"] if s["status"] != "approved"), None)

def cmd_new(a):
    slug = "".join(c if c.isalnum() else "-" for c in a.name.lower()).strip("-")
    d = PROJECTS / slug
    if d.exists(): sys.exit(f"{slug} exists")
    for sub in ["footage", "cache", "renders"] + [s[0] for s in STEPS]: (d / sub).mkdir(parents=True)
    p = dict(name=a.name, slug=slug, created=now(), format=a.format, template=a.template, brief=a.brief or "",
             steps=[dict(id=i, name=n, status="in_progress" if k == 0 else "locked", outputs=o, history=[])
                    for k, (i, n, o) in enumerate(STEPS)])
    save(d, p)
    (d / "BRIEF.md").write_text(f"# {a.name}\n\nformat: {a.format}\ntemplate: {a.template or '-'}\n\n## Goal\n{a.brief or '(describe the video, audience, platform, length, tone)'}\n\n## References\n-\n")
    if a.template:
        t = ROOT / "templates" / a.template
        if not t.exists(): sys.exit(f"template {a.template} not found in templates/")
        shutil.copytree(t, d / "template", dirs_exist_ok=True)
    print(f"created projects/{slug}  (step 01-setup in progress)")

def cmd_list(a):
    for d in sorted(PROJECTS.glob("*/project.json")):
        p = json.loads(d.read_text()); c = current(p)
        print(f"{p['slug']:30} {p['format']:6} {'DONE' if not c else c['id'] + ' ' + c['status']}")

def probe(path):
    try:
        j = json.loads(subprocess.check_output(["ffprobe", "-v", "error", "-show_format", "-show_streams", "-of", "json", str(path)]))
    except Exception as e:
        return {"error": str(e)[:200]}
    v = next((s for s in j.get("streams", []) if s.get("codec_type") == "video"), {})
    au = next((s for s in j.get("streams", []) if s.get("codec_type") == "audio"), {})
    fr = v.get("avg_frame_rate", "0/1").split("/")
    return dict(duration_s=round(float(j.get("format", {}).get("duration", 0) or 0), 3),
                width=v.get("width"), height=v.get("height"), fps=round(float(fr[0]) / float(fr[1]), 3) if len(fr) == 2 and float(fr[1]) else None,
                vcodec=v.get("codec_name"), acodec=au.get("codec_name"), channels=au.get("channels"),
                created=j.get("format", {}).get("tags", {}).get("creation_time"), size_mb=round(int(j.get("format", {}).get("size", 0)) / 1e6, 1))

def cmd_import(a):
    d = pdir(a.project); fj = d / "01-setup/footage.json"
    reg = json.loads(fj.read_text()) if fj.exists() else {"clips": []}
    have = {c["source"] for c in reg["clips"]}
    files = []
    for p in map(lambda x: Path(x).expanduser().resolve(), a.paths):
        files += sorted(f for f in (p.rglob("*") if p.is_dir() else [p]) if f.suffix.lower() in MEDIA and not f.name.startswith("."))
    for f in files:
        if str(f) in have: continue
        n = len(reg["clips"]) + 1
        dest = d / "footage" / f"{n:03d}_{f.name}"
        if a.copy: shutil.copy2(f, dest)
        else: os.symlink(f, dest)
        reg["clips"].append(dict(id=f"C{n:03d}", file=str(dest.relative_to(d)), source=str(f), imported=now(), **probe(f), label="", notes=""))
        print(f"  C{n:03d}  {f.name}")
    fj.write_text(json.dumps(reg, indent=1, ensure_ascii=False))
    print(f"{len(reg['clips'])} clips registered in {fj.relative_to(ROOT)}")
    if a.transcribe: cmd_transcribe(argparse.Namespace(project=a.project, model="small", language=None))
    if a.analyze:
        from engine.analyze import analyse; analyse(a.project)

def cmd_transcribe(a):
    from faster_whisper import WhisperModel
    d = pdir(a.project); reg = json.loads((d / "01-setup/footage.json").read_text())
    m = WhisperModel(a.model, device="cpu", compute_type="int8")
    out = d / "cache/transcripts"; out.mkdir(parents=True, exist_ok=True)
    for c in reg["clips"]:
        t = out / f"{c['id']}.json"
        if t.exists() or not c.get("acodec"): continue
        segs, info = m.transcribe(str(d / c["file"]), word_timestamps=True, vad_filter=True, language=a.language)
        data = dict(language=info.language, segments=[dict(start=s.start, end=s.end, text=s.text.strip(),
                    words=[dict(w=w.word, s=round(w.start, 3), e=round(w.end, 3), p=round(w.probability, 3)) for w in (s.words or [])]) for s in segs])
        t.write_text(json.dumps(data, ensure_ascii=False)); c["transcript"] = str(t.relative_to(d))
        print(f"  {c['id']}: {len(data['segments'])} segments ({info.language})")
    (d / "01-setup/footage.json").write_text(json.dumps(reg, indent=1, ensure_ascii=False))

def cmd_status(a):
    d = pdir(a.project); p = load(d)
    print(f"{p['name']}  [{p['format']}]  template={p.get('template') or '-'}")
    for s in p["steps"]:
        mark = {"approved": "✓", "in_progress": "▶", "awaiting_approval": "?", "locked": "·"}[s["status"]]
        print(f"  {mark} {s['id']:15} {s['status']:18} {s.get('approved_at','')}")

def snapshot_files(d, step):
    sd = d / step["id"]
    return {str(f.relative_to(sd)): f.read_text(errors="replace") for f in sorted(sd.rglob("*"))
            if f.is_file() and "_proposal" not in f.parts and "_agent" not in f.parts and f.suffix in {".json", ".md", ".html", ".css", ".js", ".txt", ".srt", ".vtt", ".edl", ".xml", ".otio"} and f.stat().st_size < 2_000_000}

def cmd_propose(a):
    d = pdir(a.project); p = load(d); s = current(p)
    if not s: sys.exit("all steps approved")
    snap = d / s["id"] / "_proposal"; shutil.rmtree(snap, ignore_errors=True); snap.mkdir()
    files = snapshot_files(d, s)
    for k, v in files.items(): (snap / k).parent.mkdir(parents=True, exist_ok=True); (snap / k).write_text(v)
    s["status"] = "awaiting_approval"; s["proposed_at"] = now(); s["history"].append({"t": now(), "event": "proposed", "files": list(files)})
    save(d, p); print(f"{s['id']} proposal snapshotted ({len(files)} files). Waiting for your approval.")

def diff_against_proposal(d, s):
    snap = d / s["id"] / "_proposal"
    if not snap.exists(): return []
    before = {str(f.relative_to(snap)): f.read_text(errors="replace") for f in snap.rglob("*") if f.is_file()}
    after = snapshot_files(d, s); out = []
    for k in sorted(set(before) | set(after)):
        b, c = before.get(k, ""), after.get(k, "")
        if b != c:
            out.append({"file": k, "diff": "".join(difflib.unified_diff(b.splitlines(1), c.splitlines(1), f"proposal/{k}", f"approved/{k}", n=1))[:20000]})
    return out

def log_learning(p, s, kind, why, diffs):
    LEARN.mkdir(parents=True, exist_ok=True)
    rec = dict(t=now(), project=p["slug"], template=p.get("template"), format=p["format"], step=s["id"], event=kind, why=why or "", changes=diffs)
    with (LEARN / "edits.jsonl").open("a") as f: f.write(json.dumps(rec, ensure_ascii=False) + "\n")
    return rec

def cmd_approve(a):
    if os.environ.get("ENGINE_AGENT") == "1":
        sys.exit("refused: approval belongs to the user (this is an agent run). Run `engine propose` and stop.")
    d = pdir(a.project); p = load(d); s = current(p)
    if not s: sys.exit("all steps approved")
    if s["status"] != "awaiting_approval": sys.exit(f"{s['id']} has no proposal yet (status {s['status']}): run propose first")
    diffs = diff_against_proposal(d, s)
    log_learning(p, s, "approved", a.why, diffs)
    s["status"] = "approved"; s["approved_at"] = now(); s["history"].append({"t": now(), "event": "approved", "why": a.why, "changed_files": [x["file"] for x in diffs]})
    nxt = current(p)
    if nxt: nxt["status"] = "in_progress"
    save(d, p)
    print(f"✓ {s['id']} approved ({len(diffs)} files changed vs proposal — logged to brain/learning/edits.jsonl)")
    print(f"▶ next: {nxt['id']}" if nxt else "🎬 project complete")

def auto_advance(slug, why):
    """Agentic mode only, called in-process by engine.run (never a CLI command, so no session can call it): the reviewer
    passed, so the runner moves the step on. It is logged as `auto_advanced`, not as the user's approval, and teaches nothing."""
    d = pdir(slug); p = load(d); s = current(p)
    if not s or s["status"] != "awaiting_approval": raise RuntimeError("nothing proposed to advance")
    s["status"] = "approved"; s["auto"] = True; s["approved_at"] = now()
    s["history"].append({"t": now(), "event": "auto_advanced", "why": why})
    nxt = current(p)
    if nxt: nxt["status"] = "in_progress"
    save(d, p)

def cmd_revise(a):
    if os.environ.get("ENGINE_AGENT") == "1": sys.exit("refused: only the user sends a step back")
    d = pdir(a.project); p = load(d); s = current(p)
    log_learning(p, s, "revision_requested", a.why, diff_against_proposal(d, s))
    s["status"] = "in_progress"; s["history"].append({"t": now(), "event": "revise", "why": a.why}); save(d, p)
    print(f"↺ {s['id']} back in progress. Feedback logged.")

def cmd_reopen(a):
    """the user sends the project back to an earlier, already approved step (a restyle, a new idea). That step and every
    later one are redone: the step goes back to in_progress, the later ones are locked again. What they made so far is
    kept for comparison in cache/v<n>/<step>/ (moved out, so the next agents start clean). Logged as a revision request."""
    if os.environ.get("ENGINE_AGENT") == "1": sys.exit("refused: only the user reopens a step")
    d = pdir(a.project); p = load(d); ids = [s["id"] for s in p["steps"]]
    if a.to not in ids: sys.exit(f"no step {a.to}; steps: {', '.join(ids)}")
    k = ids.index(a.to); cur = current(p)
    if cur and ids.index(cur["id"]) < k: sys.exit(f"{a.to} is not done yet: the project is at {cur['id']}. Use revise.")
    if cur: log_learning(p, cur, "revision_requested", a.why, diff_against_proposal(d, cur))
    n = 1
    while (d / "cache" / f"v{n}").exists(): n += 1
    keep = d / "cache" / f"v{n}"
    if (d / "renders").exists():     # the renders of that version too: the redo writes the same names
        (keep / "renders").mkdir(parents=True, exist_ok=True)
        for f in (d / "renders").glob("*"):
            if f.is_file(): shutil.copy2(f, keep / "renders" / f.name)
    for s in p["steps"][k:]:
        sd = d / s["id"]
        if sd.exists() and any(sd.iterdir()):
            (keep / s["id"]).parent.mkdir(parents=True, exist_ok=True); shutil.move(str(sd), str(keep / s["id"])); sd.mkdir()
        for x in ("auto", "approved_at", "proposed_at"): s.pop(x, None)
        s["status"] = "in_progress" if s["id"] == a.to else "locked"
        s["history"].append({"t": now(), "event": "reopened" if s["id"] == a.to else "relocked", "why": a.why, "kept": str(keep.relative_to(d))})
    save(d, p)
    print(f"↺ back to {a.to} (in progress); {', '.join(ids[k + 1:]) or 'nothing'} locked again. Earlier work kept in {keep.relative_to(d)}/. Feedback logged.")

def cmd_learn(a):
    pref = LEARN / "preferences.md"
    print(pref.read_text() if pref.exists() else "(no preferences yet)")
    for name in ("edits.jsonl", "sfx_decisions.jsonl"):
        f = LEARN / name; n = sum(1 for _ in f.open()) if f.exists() else 0
        print(f"{name}: {n} records")

def main():
    ap = argparse.ArgumentParser(prog="engine"); sp = ap.add_subparsers(dest="cmd", required=True)
    x = sp.add_parser("new"); x.add_argument("name"); x.add_argument("--template"); x.add_argument("--format", default="16:9"); x.add_argument("--brief")
    sp.add_parser("list")
    x = sp.add_parser("import"); x.add_argument("project"); x.add_argument("paths", nargs="+"); x.add_argument("--copy", action="store_true"); x.add_argument("--transcribe", action="store_true"); x.add_argument("--analyze", action="store_true")
    x = sp.add_parser("transcribe"); x.add_argument("project"); x.add_argument("--model", default="small"); x.add_argument("--language")
    x = sp.add_parser("status"); x.add_argument("project")
    x = sp.add_parser("propose"); x.add_argument("project")
    x = sp.add_parser("approve"); x.add_argument("project"); x.add_argument("--why", default="")
    x = sp.add_parser("revise"); x.add_argument("project"); x.add_argument("--why", required=True)
    x = sp.add_parser("reopen"); x.add_argument("project"); x.add_argument("--to", required=True); x.add_argument("--why", required=True)
    sp.add_parser("learn")
    a = ap.parse_args(); globals()["cmd_" + a.cmd](a)

if __name__ == "__main__":
    main()
