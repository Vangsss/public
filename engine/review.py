"""The user's timed comments on a project's renders (Studio › Projects › Review).

  projects/<p>/_review/comments.json   [{id, render, t, text, created, status: open|done, frame}]
  projects/<p>/_review/frames/<id>.jpg the frame at the comment's time (so an agent can look at what the user meant)

Open comments are given to every pipeline agent of the project and to the project's chat; the user marks them done.
Only Studio (the user's clicks) writes this file; agents read it.
"""
import json, subprocess, threading, time, uuid
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PROJECTS = ROOT / "projects"
LOCK = threading.Lock()

def path(slug): return PROJECTS / slug / "_review" / "comments.json"

def load(slug):
    f = path(slug)
    return json.loads(f.read_text()) if f.exists() else []

def save(slug, rows):
    f = path(slug); f.parent.mkdir(parents=True, exist_ok=True)
    tmp = f.with_suffix(".tmp"); tmp.write_text(json.dumps(rows, ensure_ascii=False, indent=1)); tmp.replace(f)

def stamp(t):
    m, s = divmod(max(0.0, float(t)), 60); return f"{int(m)}:{s:04.1f}"

def grab(slug, render, t, cid):
    src = PROJECTS / slug / "renders" / Path(render).name; out = PROJECTS / slug / "_review" / "frames" / f"{cid}.jpg"
    if not src.exists(): return None
    out.parent.mkdir(parents=True, exist_ok=True)
    r = subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{float(t):.3f}", "-i", str(src), "-frames:v", "1", "-vf", "scale=960:-2", "-q:v", "3", str(out)], capture_output=True)
    return str(out.relative_to(PROJECTS / slug)) if r.returncode == 0 and out.exists() else None

def add(slug, render, t, text):
    cid = uuid.uuid4().hex[:8]
    row = dict(id=cid, render=Path(render).name, t=round(float(t), 2), text=text.strip(), created=time.strftime("%Y-%m-%dT%H:%M:%S"), status="open")
    row["frame"] = grab(slug, render, t, cid)
    with LOCK:
        rows = load(slug); rows.append(row); save(slug, rows)
    return row

def update(slug, cid, **kw):
    with LOCK:
        rows = load(slug); hit = None
        for r in rows:
            if r["id"] == cid:
                for k in ("text", "status"):
                    if k in kw and kw[k] is not None: r[k] = kw[k]
                hit = r
        if kw.get("delete"):
            rows = [r for r in rows if r["id"] != cid]
            f = PROJECTS / slug / "_review" / "frames" / f"{cid}.jpg"
            if f.exists(): f.unlink()
        save(slug, rows)
    return hit

def open_lines(slug):
    """the open comments as lines for an agent prompt (empty when there are none)"""
    rows = [r for r in load(slug) if r.get("status") != "done"]
    out = []
    for r in sorted(rows, key=lambda r: (r["render"], r["t"])):
        out.append(f"- [{r['render']} @ {stamp(r['t'])}] {r['text']}" + (f"  (frame: projects/{slug}/{r['frame']})" if r.get("frame") else ""))
    return out
