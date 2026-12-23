"""Studio: one local app for the whole brain and the pipeline.

  .venv/bin/python -m engine.studio            -> http://localhost:8765

Pages (UI in tools/studio, built to tools/studio/dist): Overview, Projects (the 7 steps, run the agent, approve or
send back), Looks (448 HyperFrames looks), Sounds (review: listen, approve, delete), Pipeline (the playbooks),
Learning (preferences, every approval diff, every sound decision).

One writer: this server is the only process that writes brain/sfx/catalog.json while it runs (the old review UI
stays at /review). Approval happens only on a request from the page, with the words the user typed.
"""
import json, mimetypes, os, re, signal, subprocess, sys, threading, time
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from pathlib import Path
from urllib.parse import urlparse, parse_qs, unquote

from engine import claude_cli, chat as chatmod, review
from engine.run import running as run_alive
from engine.sfx_review_server import CATEGORIES, LOCK, LOG as SFX_LOG, load as load_catalog, relocate, save as save_catalog

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "tools/studio/dist"
LOOKS = ROOT / "brain/looks/hyperframes"
MINE = ROOT / "brain/looks/mine"          # the user's own looks (same layout; preview video is a local mp4)
def look_dir(slug): return MINE if (MINE / "cards" / f"{slug}.md").exists() else LOOKS
PROJECTS = ROOT / "projects"
LEARN = ROOT / "brain/learning"
PY = str(ROOT / ".venv/bin/python") if (ROOT / ".venv/bin/python").exists() else sys.executable
_cache = {}

def cached(key, path, build):
    m = path.stat().st_mtime if path.exists() else 0
    if key not in _cache or _cache[key][0] != m: _cache[key] = (m, build())
    return _cache[key][1]

def front(md):
    """front matter -> dict (simple YAML: scalars and [lists])"""
    out = {}
    if md.startswith("---"):
        head = md.split("---", 2)[1]
        for line in head.strip().splitlines():
            k, _, v = line.partition(":"); v = v.strip()
            out[k.strip()] = [x.strip() for x in v.strip("[]").split(",") if x.strip()] if v.startswith("[") else v
    return out

def looks():
    def build():
        out = []
        for base in (MINE, LOOKS):
          idx = json.loads((base / "index.json").read_text()) if (base / "index.json").exists() else []
          for it in idx:
            card = base / "cards" / f"{it['slug']}.md"
            fm = front(card.read_text()) if card.exists() else {}
            out.append(dict(slug=it["slug"], name=it["name"], desc=it.get("desc", ""), category=it.get("category"), kind=it.get("kind"),
                            duration=it.get("duration"), width=it.get("width"), height=it.get("height"), mood=fm.get("mood", []),
                            energy=fm.get("energy"), tags=fm.get("tags", []), install=fm.get("install") or f"npx hyperframes add {it['slug']}",
                            video=it.get("preview_mp4"), has_sheet=(base / "sheets" / f"{it['slug']}.jpg").exists(), mine=base == MINE))
        return out
    m = max((p.stat().st_mtime for p in (MINE / "index.json", *MINE.glob("cards/*.md"))) if MINE.exists() else [0])
    if _cache.get("mine_m") != m: _cache.pop("looks", None); _cache["mine_m"] = m
    return cached("looks", LOOKS / "index.json", build)

def jsonl(path, tail=None):
    if not path.exists(): return []
    rows = [json.loads(l) for l in path.read_text().splitlines() if l.strip()]
    return rows[-tail:] if tail else rows

def read(path): return path.read_text() if path.exists() else ""

def project(slug):
    d = PROJECTS / slug; pj = d / "project.json"
    if not pj.exists(): return None
    p = json.loads(pj.read_text())
    for s in p["steps"]:
        sd = d / s["id"]; ad = sd / "_agent"
        s["files"] = sorted(str(f.relative_to(sd)) for f in sd.rglob("*") if f.is_file() and "_proposal" not in f.parts and "_agent" not in f.parts)[:200] if sd.exists() else []
        run = json.loads(read(ad / "run.json") or "{}")
        if run.get("state") == "running" and not alive(run.get("pid")): run["state"] = "stopped"
        s["run"] = run or None
        s["summary"] = read(ad / "summary.md")
    st = json.loads(read(d / "_run/state.json") or "{}")
    if st.get("state") == "running" and not alive(st.get("pid")): st["state"] = "stopped"
    p["pipeline"] = st or None
    p["renders"] = sorted(f.name for f in (d / "renders").glob("*") if f.is_file()) if (d / "renders").exists() else []
    p["renders_info"] = sorted((dict(name=f.name, mtime=f.stat().st_mtime, size_mb=round(f.stat().st_size / 1e6, 1)) for f in (d / "renders").glob("*") if f.is_file()), key=lambda r: r["mtime"]) if (d / "renders").exists() else []
    p["brief_md"] = read(d / "BRIEF.md")
    return p

def alive(pid):
    try: os.kill(int(pid), 0); return True
    except Exception: return False

CATALOG_PATH = ROOT / "brain/sfx/catalog.json"
def catalog_items(): return cached("catalog", CATALOG_PATH, lambda: load_catalog()["items"])

def overview():
    cat = catalog_items()
    by = lambda key, rows: dict(sorted(((k, sum(1 for r in rows if r.get(key) == k)) for k in {r.get(key) for r in rows}), key=lambda x: -x[1]))
    lk = looks()
    projs = [project(p.parent.name) for p in sorted(PROJECTS.glob("*/project.json"))]
    return dict(
        sounds=dict(total=len(cat), status=by("status", cat), category=by("category", cat), source=by("source", cat)),
        looks=dict(total=len(lk), category=by("category", lk), kind=by("kind", lk)),
        projects=[dict(slug=p["slug"], name=p["name"], format=p["format"], template=p.get("template"),
                       steps=[dict(id=s["id"], name=s["name"], status=s["status"], running=(s.get("run") or {}).get("state") == "running") for s in p["steps"]]) for p in projs if p],
        learning=dict(edits=len(jsonl(LEARN / "edits.jsonl")), sound_decisions=len(jsonl(SFX_LOG)),
                      rules=sum(1 for l in read(LEARN / "preferences.md").splitlines() if l.startswith("- ") and "none yet" not in l)),
        templates=sorted(t.name for t in (ROOT / "templates").iterdir() if t.is_dir()),
    )

def pipeline():
    out = []
    from engine.__main__ import STEPS
    for sid, name, outputs in STEPS:
        out.append(dict(id=sid, name=name, outputs=outputs, playbook=read(ROOT / "pipeline" / f"{sid}.md")))
    return out

def run_cli(*args):
    r = subprocess.run([PY, "-m", "engine", *args], cwd=ROOT, capture_output=True, text=True, env={k: v for k, v in os.environ.items() if k != "ENGINE_AGENT"})
    return r.returncode, (r.stdout + r.stderr).strip()

def start_agent(slug, note="", model="", effort="", mode="layers", review_model=""):
    """starts the pipeline runner (engine.run): per step a maker, a reviewer and a fixer; layers stops after each step"""
    args = [PY, "-m", "engine.run", slug, "--mode", mode] + (["--note", note] if note else []) + (["--model", model] if model else []) \
        + (["--review-model", review_model] if review_model else []) + (["--effort", effort] if effort else [])
    p = project(slug); s = next((x for x in p["steps"] if x["status"] != "approved"), None)
    if not s: return 400, "all steps approved"
    if run_alive(slug): return 409, "a run is already going"
    if s["status"] == "awaiting_approval" and not note: return 409, f"{s['id']} is waiting for your approval"
    rd = PROJECTS / slug / "_run"; rd.mkdir(exist_ok=True)
    started = read(rd / "state.json")
    out = open(rd / "runner.out", "a")
    env = {k: v for k, v in os.environ.items() if k != "ENGINE_AGENT"}
    subprocess.Popen(args, cwd=ROOT, stdout=out, stderr=subprocess.STDOUT, start_new_session=True, env=env)
    for _ in range(40):                       # wait until state.json is the new run's (or the runner refused)
        time.sleep(0.1)
        st = read(rd / "state.json")
        if st != started and json.loads(st or "{}").get("state") == "running": return 200, f"{mode} run started on {s['id']}"
    tail = read(rd / "runner.out")[-400:]
    return (400 if tail.strip() else 200), tail or "starting"

MEDIA = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".mp4", ".mov", ".webm", ".wav", ".mp3", ".m4a"}
def live(slug):
    """what the runner is doing now and what it has made so far, for the live view"""
    d = PROJECTS / slug; p = project(slug)
    if not p: return None
    st = p.get("pipeline") or {}
    rows = jsonl(d / "_run/log.jsonl")
    media = []
    for s in p["steps"]:
        sd = d / s["id"]
        if not sd.exists(): continue
        for f in sd.rglob("*"):
            if f.suffix.lower() in MEDIA and f.is_file() and not ({"_proposal", "node_modules"} & set(f.parts)):
                media.append({"step": s["id"], "path": str(f.relative_to(sd)), "m": f.stat().st_mtime, "size": f.stat().st_size})
    for f in (d / "renders").glob("*") if (d / "renders").exists() else []:
        if f.suffix.lower() in MEDIA: media.append({"step": "renders", "path": f.name, "m": f.stat().st_mtime, "size": f.stat().st_size})
    media.sort(key=lambda x: -x["m"])
    reviews = {}
    for s in p["steps"]:
        r = read(d / s["id"] / "_agent/review.json")
        if r: reviews[s["id"]] = json.loads(r)
    return dict(state=st, steps=[dict(id=s["id"], name=s["name"], status=s["status"], auto=s.get("auto", False), run=s.get("run"),
                                       phase=(st.get("steps") or {}).get(s["id"], {})) for s in p["steps"]],
                events=rows[-60:], media=media[:24], reviews=reviews)

def chats():
    out = []
    for m in sorted(chatmod.CHATS.glob("*/meta.json"), reverse=True):
        x = json.loads(m.read_text()); x["running"] = bool(x.get("pid")) and alive(x["pid"]); out.append(x)
    return out

def chat_send(cid, text, model):
    m = chatmod.read_meta(cid)
    if m.get("pid") and alive(m["pid"]): return 409, "still answering"
    f = chatmod.CHATS / cid / "in.txt"; f.write_text(text)
    out = open(chatmod.CHATS / cid / "chat.out", "a")
    subprocess.Popen([PY, "-m", "engine.chat", "send", cid, "--text-file", str(f), "--model", model or m.get("model") or ""],
                     cwd=ROOT, stdout=out, stderr=subprocess.STDOUT, start_new_session=True, env={k: v for k, v in os.environ.items() if k != "ENGINE_AGENT"})
    return 200, "sent"

class H(BaseHTTPRequestHandler):
    def log_message(self, *a): pass

    def send(self, code, body, ctype="application/json", cache=False):
        b = body if isinstance(body, bytes) else json.dumps(body, ensure_ascii=False).encode()
        self.send_response(code); self.send_header("Content-Type", ctype); self.send_header("Content-Length", str(len(b)))
        self.send_header("Cache-Control", "public, max-age=86400" if cache else "no-store"); self.end_headers(); self.wfile.write(b)

    def file(self, path, cache=True):
        if not path.exists() or not path.is_file(): return self.send(404, {"error": "missing"})
        data = path.read_bytes(); ctype = mimetypes.guess_type(str(path))[0] or "application/octet-stream"
        if path.suffix.lower() == ".aac": ctype = "audio/aac"
        rng = self.headers.get("Range")
        if rng and rng.startswith("bytes="):
            s, _, e = rng[6:].partition("-"); s = int(s or 0); e = min(int(e) if e else len(data) - 1, len(data) - 1)
            self.send_response(206); self.send_header("Content-Type", ctype); self.send_header("Accept-Ranges", "bytes")
            self.send_header("Content-Range", f"bytes {s}-{e}/{len(data)}"); self.send_header("Content-Length", str(e - s + 1))
            self.end_headers(); self.wfile.write(data[s:e + 1]); return
        self.send_response(200); self.send_header("Content-Type", ctype); self.send_header("Accept-Ranges", "bytes")
        self.send_header("Cache-Control", "public, max-age=86400" if cache else "no-store")
        self.send_header("Content-Length", str(len(data))); self.end_headers(); self.wfile.write(data)

    def body(self):
        return json.loads(self.rfile.read(int(self.headers.get("Content-Length", 0))) or b"{}")

    def do_GET(self):
        u = urlparse(self.path); path = unquote(u.path); q = parse_qs(u.query)
        if path == "/review": return self.file(ROOT / "tools/sfx-review/index.html", cache=False)
        if path == "/api/overview": return self.send(200, overview())
        if path == "/api/looks": return self.send(200, looks())
        m = re.fullmatch(r"/api/looks/([\w.-]+)", path)
        if m:
            d = look_dir(m[1]); return self.send(200, {"card": read(d / "cards" / f"{m[1]}.md"), "raw": read(d / "raw" / f"{m[1]}.md")[:60000]})
        m = re.fullmatch(r"/looks/(preview|sheet)/([\w.-]+)\.jpg", path)
        if m: return self.file(look_dir(m[2]) / ("previews" if m[1] == "preview" else "sheets") / f"{m[2]}.jpg")
        m = re.fullmatch(r"/looks/video/([\w.-]+)\.mp4", path)
        if m: return self.file(MINE / "previews" / f"{m[1]}.mp4")
        if path == "/api/items":
            return self.send(200, {"categories": CATEGORIES, "items": [
                {k: it.get(k) for k in ("id", "name", "source", "licence", "category", "category_from", "tags", "description", "analysis", "status", "notes", "rating")}
                for it in load_catalog()["items"]]})
        if path.startswith("/audio/"):
            it = next((x for x in load_catalog()["items"] if x["id"] == path[7:]), None)
            return self.file(ROOT / it["path"]) if it else self.send(404, {"error": "unknown"})
        if path == "/api/pipeline": return self.send(200, pipeline())
        if path == "/api/claude":
            return self.send(200, {"auth": claude_cli.auth_status(q.get("fresh") == ["1"]), "models": claude_cli.MODELS, "connectors": claude_cli.connectors()})
        if path == "/api/chats": return self.send(200, chats())
        m = re.fullmatch(r"/api/chats/([\w-]+)", path)
        if m:
            if not chatmod.meta_path(m[1]).exists(): return self.send(404, {"error": "no chat"})
            rows = jsonl(chatmod.CHATS / m[1] / "log.jsonl"); since = int(q.get("since", ["0"])[0])
            meta = chatmod.read_meta(m[1]); meta["running"] = bool(meta.get("pid")) and alive(meta["pid"])
            return self.send(200, {"meta": meta, "events": rows[since:], "next": len(rows)})
        m = re.fullmatch(r"/api/chats/([\w-]+)/files/(.+)", path)
        if m:
            f = (chatmod.CHATS / m[1] / "files" / m[2]).resolve()
            if not str(f).startswith(str((chatmod.CHATS / m[1]).resolve())): return self.send(403, {"error": "outside chat"})
            return self.file(f, cache=False)
        m = re.fullmatch(r"/api/projects/([\w-]+)/live", path)
        if m:
            v = live(m[1]); return self.send(200, v) if v else self.send(404, {"error": "no project"})
        if path == "/api/projects": return self.send(200, overview()["projects"])
        m = re.fullmatch(r"/api/projects/([\w-]+)", path)
        if m:
            p = project(m[1]); return self.send(200, p) if p else self.send(404, {"error": "no project"})
        m = re.fullmatch(r"/api/projects/([\w-]+)/comments", path)
        if m: return self.send(200, review.load(m[1]))
        m = re.fullmatch(r"/api/projects/([\w-]+)/review/frames/(\w+\.jpg)", path)
        if m: return self.file(PROJECTS / m[1] / "_review/frames" / m[2], cache=True)
        m = re.fullmatch(r"/api/projects/([\w-]+)/log/([\w-]+)", path)
        if m:
            rows = jsonl(PROJECTS / m[1] / m[2] / "_agent/log.jsonl"); since = int(q.get("since", ["0"])[0])
            return self.send(200, {"events": rows[since:], "next": len(rows)})
        m = re.fullmatch(r"/api/projects/([\w-]+)/file/([\w-]+)/(.+)", path)
        if m:
            f = (PROJECTS / m[1] / m[2] / m[3]).resolve()
            if not str(f).startswith(str((PROJECTS / m[1]).resolve())): return self.send(403, {"error": "outside project"})
            return self.file(f, cache=False)
        m = re.fullmatch(r"/renders/([\w-]+)/(.+)", path)
        if m: return self.file(PROJECTS / m[1] / "renders" / Path(m[2]).name, cache=False)
        if path == "/api/learning":
            return self.send(200, dict(preferences=read(LEARN / "preferences.md"), edits=jsonl(LEARN / "edits.jsonl", 200)[::-1],
                                       sound_decisions=jsonl(SFX_LOG, 300)[::-1], plugins=read(ROOT / "brain/plugins.md"),
                                       sources=read(ROOT / "brain/sfx/sources.md"), candy=read(ROOT / "brain/sfx/candy_analysis.md")))
        # the app
        f = (DIST / path.lstrip("/")).resolve()
        if path != "/" and f.is_file() and str(f).startswith(str(DIST.resolve())): return self.file(f, cache="/assets/" in path)
        if (DIST / "index.html").exists(): return self.send(200, (DIST / "index.html").read_bytes(), "text/html; charset=utf-8")
        return self.send(200, b"Studio UI not built yet: cd tools/studio && npm install && npm run build. Old review UI: /review", "text/plain")

    def do_POST(self):
        # only this app may act: JSON from a localhost page (a web page elsewhere cannot approve or start runs)
        origin = self.headers.get("Origin") or ""
        if not (self.headers.get("Content-Type") or "").startswith("application/json") or (origin and not re.match(r"^https?://(localhost|127\.0\.0\.1)(:\d+)?$", origin)):
            return self.send(403, {"error": "refused: not from the Studio page"})
        path = urlparse(self.path).path; b = self.body()
        if path == "/api/decide": return self.decide(b)
        if path == "/api/claude/login": claude_cli.login(); return self.send(200, {"ok": True, "out": "A sign-in page opened in your browser."})
        if path == "/api/claude/probe": return self.send(200, claude_cli.probe())
        if path == "/api/claude/connectors":     # {key: {chat: bool, agents: bool}}
            s = claude_cli.settings()
            for k, v in (b.get("connectors") or {}).items(): s["connectors"].setdefault(k, {}).update({x: bool(v[x]) for x in ("chat", "agents") if x in v})
            claude_cli.save_settings(s); return self.send(200, {"ok": True})
        if path == "/api/chats": return self.send(200, chatmod.new(b.get("project") or "", b.get("model") or ""))
        m = re.fullmatch(r"/api/chats/([\w-]+)/(send|stop|update)", path)
        if m:
            if not chatmod.meta_path(m[1]).exists(): return self.send(404, {"error": "no chat"})
            if m[2] == "send":
                text = (b.get("text") or "").strip()
                if not text: return self.send(400, {"error": "empty"})
                code, out = chat_send(m[1], text, b.get("model") or ""); return self.send(code, {"ok": code == 200, "out": out})
            if m[2] == "update":
                meta = chatmod.read_meta(m[1])
                for k in ("project", "model", "title"):
                    if k in b: meta[k] = b[k] or None if k == "project" else b[k]
                chatmod.write_meta(meta); return self.send(200, {"ok": True})
            meta = chatmod.read_meta(m[1])
            if meta.get("pid") and alive(meta["pid"]): os.kill(int(meta["pid"]), signal.SIGTERM)
            return self.send(200, {"ok": True})
        if path == "/api/projects":
            name = (b.get("name") or "").strip()
            if not name: return self.send(400, {"error": "name"})
            args = ["new", name, "--format", b.get("format") or "16:9"] + (["--template", b["template"]] if b.get("template") else []) + (["--brief", b["brief"]] if b.get("brief") else [])
            code, out = run_cli(*args); return self.send(200 if code == 0 else 400, {"ok": code == 0, "out": out})
        m = re.fullmatch(r"/api/projects/([\w-]+)/comments(?:/(\w+))?", path)
        if m:
            if not project(m[1]): return self.send(404, {"error": "no project"})
            if m[2]: return self.send(200, review.update(m[1], m[2], text=b.get("text"), status=b.get("status"), delete=b.get("delete")) or {})
            text = (b.get("text") or "").strip()
            if not text or not b.get("render"): return self.send(400, {"error": "say something, on a render"})
            return self.send(200, review.add(m[1], b["render"], b.get("t") or 0, text))
        m = re.fullmatch(r"/api/projects/([\w-]+)/reopen", path)
        if m:
            why = (b.get("why") or "").strip()
            if not why or not b.get("to"): return self.send(400, {"error": "say which step and why"})
            code, out = run_cli("reopen", m[1], "--to", b["to"], "--why", why)
            return self.send(200 if code == 0 else 400, {"ok": code == 0, "out": out})
        m = re.fullmatch(r"/api/projects/([\w-]+)/(run|approve|revise|stop|import)", path)
        if not m: return self.send(404, {"error": "not found"})
        slug, act = m[1], m[2]
        if not project(slug): return self.send(404, {"error": "no project"})
        if act == "run":
            code, out = start_agent(slug, b.get("note", ""), b.get("model", ""), b.get("effort", ""), b.get("mode") or "layers", b.get("review_model", ""))
            return self.send(code, {"ok": code == 200, "out": out})
        if act == "approve":     # the user's click, with the user's words
            code, out = run_cli("approve", slug, "--why", b.get("why", ""))
            if code == 0:
                learn = subprocess.Popen([PY, "-m", "engine.run", "--learn", slug], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)
                if b.get("auto_next"):   # the next step starts after the rule is learned, so it reads the new rule
                    threading.Thread(target=lambda: (learn.wait(), start_agent(slug, model=b.get("model", ""), effort=b.get("effort", ""), mode=b.get("mode") or "layers")), daemon=True).start()
            return self.send(200 if code == 0 else 400, {"ok": code == 0, "out": out})
        if act == "revise":
            why = (b.get("why") or "").strip()
            if not why: return self.send(400, {"error": "say what to change"})
            if b.get("rerun"):
                code, out = start_agent(slug, note=why, model=b.get("model", ""), effort=b.get("effort", ""), mode=b.get("mode") or "layers")
                return self.send(code, {"ok": code == 200, "out": out})
            code, out = run_cli("revise", slug, "--why", why)
            if code == 0: subprocess.Popen([PY, "-m", "engine.run", "--learn", slug], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)
            return self.send(200 if code == 0 else 400, {"ok": code == 0, "out": out})
        if act == "stop":
            st = run_alive(slug)
            if not st: return self.send(200, {"ok": True, "out": "nothing running"})
            try: os.kill(int(st["pid"]), signal.SIGTERM)
            except Exception as e: return self.send(500, {"error": str(e)})
            return self.send(200, {"ok": True, "out": f"stopping {st.get('step')}"})
        if act == "import":
            paths = [x for x in b.get("paths", []) if x.strip()]
            if not paths: return self.send(400, {"error": "paths"})
            code, out = run_cli("import", slug, *paths, *(["--transcribe"] if b.get("transcribe") else []), *(["--analyze"] if b.get("analyze", True) else []))
            return self.send(200 if code == 0 else 400, {"ok": code == 0, "out": out})

    def decide(self, body):
        with LOCK:
            cat = load_catalog()
            it = next((x for x in cat["items"] if x["id"] == body.get("id")), None)
            if not it: return self.send(404, {"error": "unknown id"})
            before = {k: it.get(k) for k in ("status", "category", "tags", "notes", "rating")}
            for k in ("category", "tags", "notes", "rating"):
                if k in body: it[k] = body[k]
            status = body.get("status", it["status"])
            if status not in ("pending", "approved", "rejected"): return self.send(400, {"error": "bad status"})
            if status != it["status"] or (status == "approved" and "category" in body): it["path"] = relocate(it, status)
            it["status"] = status; it["decided_at"] = time.strftime("%Y-%m-%dT%H:%M:%S")
            save_catalog(cat)
            with SFX_LOG.open("a") as f:
                f.write(json.dumps({"t": it["decided_at"], "id": it["id"], "name": it["name"], "source": it["source"], "before": before,
                                    "after": {k: it.get(k) for k in before}, "analysis": it.get("analysis")}, ensure_ascii=False) + "\n")
            return self.send(200, {"ok": True, "item": {k: it.get(k) for k in ("id", "status", "category", "tags", "notes", "rating")}})

if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
    print(f"Studio on http://localhost:{port}", flush=True)
    ThreadingHTTPServer(("127.0.0.1", port), H).serve_forever()
