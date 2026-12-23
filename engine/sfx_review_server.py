"""SFX review server: listen, approve, delete, recategorise.

  .venv/bin/python -m engine.sfx_review_server        -> http://localhost:8765

approve -> file copied to library/sfx/approved/<category>/, entry written to brain/sfx/approved.json (the SFX brain)
delete  -> file MOVED to library/sfx/rejected/ (recoverable; nothing is erased). Undo restores it.
Every decision is appended to brain/learning/sfx_decisions.jsonl so the engine learns your taste.
"""
import json, mimetypes, shutil, threading, time
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from pathlib import Path
from urllib.parse import urlparse, parse_qs, unquote

ROOT = Path(__file__).resolve().parent.parent
CATALOG = ROOT / "brain/sfx/catalog.json"
APPROVED = ROOT / "brain/sfx/approved.json"
LOG = ROOT / "brain/learning/sfx_decisions.jsonl"
UI = ROOT / "tools/sfx-review/index.html"
LOCK = threading.Lock()
CATEGORIES = ["whoosh", "impact", "riser", "downer", "transition", "glitch", "ui", "typing", "camera", "mechanical",
              "foley", "ambience", "vehicle", "phone", "censor", "cartoon", "horror", "music", "tonal", "game", "nature", "unknown", "MY"]

def load():
    return json.loads(CATALOG.read_text())

def save(cat):
    tmp = CATALOG.with_suffix(".tmp"); tmp.write_text(json.dumps(cat, indent=1, ensure_ascii=False)); tmp.replace(CATALOG)
    approved = [{k: it[k] for k in ("id", "name", "category", "tags", "description", "source", "licence", "path", "analysis", "notes", "rating") if k in it}
                for it in cat["items"] if it["status"] == "approved"]
    approved.sort(key=lambda x: (x["category"], x["name"]))
    APPROVED.write_text(json.dumps({"count": len(approved), "items": approved}, indent=1, ensure_ascii=False))

def safe_name(s):
    return "".join(c if c.isalnum() or c in " ._-" else "_" for c in s).strip()[:120] or "sfx"

def relocate(it, status):
    """Move the audio file to match its status. Returns new relative path."""
    cur = ROOT / it["path"]
    base = {"approved": ROOT / "library/sfx/approved" / it["category"],
            "rejected": ROOT / "library/sfx/rejected" / it["source"]}.get(status)
    if status == "pending":
        base = ROOT / "library/sfx/inbox" / it["source"] / "_restored"
    base.mkdir(parents=True, exist_ok=True)
    dest = base / f"{safe_name(it['name'])}__{it['id']}{cur.suffix}"
    if cur.resolve() != dest.resolve() and cur.exists():
        shutil.move(str(cur), dest)
    return str(dest.relative_to(ROOT)) if dest.exists() else it["path"]

class H(BaseHTTPRequestHandler):
    def log_message(self, *a): pass

    def send(self, code, body, ctype="application/json"):
        b = body if isinstance(body, bytes) else json.dumps(body).encode()
        self.send_response(code); self.send_header("Content-Type", ctype); self.send_header("Content-Length", str(len(b)))
        self.send_header("Cache-Control", "no-store"); self.end_headers(); self.wfile.write(b)

    def do_GET(self):
        u = urlparse(self.path)
        if u.path in ("/", "/index.html"):
            return self.send(200, UI.read_bytes(), "text/html; charset=utf-8")
        if u.path == "/api/items":
            cat = load()
            return self.send(200, {"categories": CATEGORIES, "items": [
                {k: it.get(k) for k in ("id", "name", "source", "licence", "category", "category_from", "tags", "description", "analysis", "status", "notes", "rating", "original")}
                for it in cat["items"]]})
        if u.path.startswith("/audio/"):
            iid = unquote(u.path[7:])
            it = next((x for x in load()["items"] if x["id"] == iid), None)
            if not it or not (ROOT / it["path"]).exists(): return self.send(404, {"error": "missing"})
            data = (ROOT / it["path"]).read_bytes()
            ctype = mimetypes.guess_type(it["path"])[0] or "audio/mpeg"
            if it["path"].lower().endswith(".aac"): ctype = "audio/aac"
            rng = self.headers.get("Range")
            if rng and rng.startswith("bytes="):
                s, _, e = rng[6:].partition("-"); s = int(s or 0); e = int(e) if e else len(data) - 1
                self.send_response(206); self.send_header("Content-Type", ctype)
                self.send_header("Content-Range", f"bytes {s}-{e}/{len(data)}"); self.send_header("Accept-Ranges", "bytes")
                self.send_header("Content-Length", str(e - s + 1)); self.end_headers(); self.wfile.write(data[s:e + 1]); return
            self.send_response(200); self.send_header("Content-Type", ctype); self.send_header("Accept-Ranges", "bytes")
            self.send_header("Content-Length", str(len(data))); self.end_headers(); self.wfile.write(data); return
        self.send(404, {"error": "not found"})

    def do_POST(self):
        if urlparse(self.path).path != "/api/decide": return self.send(404, {"error": "not found"})
        body = json.loads(self.rfile.read(int(self.headers.get("Content-Length", 0))) or b"{}")
        with LOCK:
            cat = load()
            it = next((x for x in cat["items"] if x["id"] == body.get("id")), None)
            if not it: return self.send(404, {"error": "unknown id"})
            before = {k: it.get(k) for k in ("status", "category", "tags", "notes", "rating")}
            for k in ("category", "tags", "notes", "rating"):
                if k in body: it[k] = body[k]
            status = body.get("status", it["status"])
            if status not in ("pending", "approved", "rejected"): return self.send(400, {"error": "bad status"})
            if status != it["status"] or (status == "approved" and "category" in body):
                it["path"] = relocate(it, status)
            it["status"] = status; it["decided_at"] = time.strftime("%Y-%m-%dT%H:%M:%S")
            save(cat)
            LOG.parent.mkdir(parents=True, exist_ok=True)
            with LOG.open("a") as f:
                f.write(json.dumps({"t": it["decided_at"], "id": it["id"], "name": it["name"], "source": it["source"],
                                    "before": before, "after": {k: it.get(k) for k in before}, "analysis": it.get("analysis")}, ensure_ascii=False) + "\n")
            return self.send(200, {"ok": True, "item": {k: it.get(k) for k in ("id", "status", "category", "tags", "notes", "rating")}})

if __name__ == "__main__":
    import sys
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
    print(f"SFX review on http://localhost:{port}")
    ThreadingHTTPServer(("127.0.0.1", port), H).serve_forever()
