"""The sound library: every sound in brain/sfx/catalog.json is ready to use, except ones the user deleted.

  python -m engine.sfx search "soft whoosh" [--category whoosh] [--source kenney] [--max-seconds 2] [-n 20]

Delete (in Studio > Sounds) moves a file to library/sfx/rejected/; Restore brings it back. Nothing is erased.
Changes the user makes are appended to brain/learning/sfx_decisions.jsonl.
"""
import argparse, json, re, shutil, threading
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CATALOG = ROOT / "brain/sfx/catalog.json"
LOG = ROOT / "brain/learning/sfx_decisions.jsonl"
LOCK = threading.Lock()
CATEGORIES = ["whoosh", "impact", "riser", "downer", "transition", "glitch", "ui", "typing", "camera", "mechanical",
              "foley", "ambience", "vehicle", "phone", "censor", "cartoon", "horror", "music", "tonal", "game", "nature", "unknown", "MY"]

def load():
    return json.loads(CATALOG.read_text()) if CATALOG.exists() else {"items": []}

def save(cat):
    tmp = CATALOG.with_suffix(".tmp"); tmp.write_text(json.dumps(cat, indent=1, ensure_ascii=False)); tmp.replace(CATALOG)

def safe_name(s):
    return "".join(c if c.isalnum() or c in " ._-" else "_" for c in s).strip()[:120] or "sfx"

def relocate(it, status):
    """Delete or restore: move the audio file. Returns the new relative path."""
    cur = ROOT / it["path"]
    base = ROOT / "library/sfx/rejected" / it["source"] if status == "rejected" else ROOT / "library/sfx/inbox" / it["source"] / "_restored"
    base.mkdir(parents=True, exist_ok=True)
    dest = base / f"{safe_name(it['name'])}__{it['id']}{cur.suffix}"
    if cur.resolve() != dest.resolve() and cur.exists():
        shutil.move(str(cur), dest)
    return str(dest.relative_to(ROOT)) if dest.exists() else it["path"]

def search(q, category=None, source=None, max_seconds=None, n=20):
    """Best matches first: name counts most, then category and tags, then description and notes; rated sounds get a lift."""
    words = re.findall(r"\w+", q.lower()); out = []
    for it in load()["items"]:
        if it["status"] == "rejected" or (category and it["category"] != category) or (source and it["source"] != source): continue
        dur = (it.get("analysis") or {}).get("duration_s")
        if max_seconds and (dur is None or dur > max_seconds): continue
        name = it["name"].lower(); mid = f"{it['category']} {' '.join(it.get('tags') or [])}".lower(); low = f"{it.get('description') or ''} {it.get('notes') or ''}".lower()
        s = sum(4 * (w in name) + 3 * (w in mid) + (w in low) for w in words)
        if s or not words: out.append((s + (it.get("rating") or 0), it))
    return [it for _, it in sorted(out, key=lambda x: (-x[0], x[1]["name"]))[:n]]

if __name__ == "__main__":
    ap = argparse.ArgumentParser(); ap.add_argument("cmd", choices=["search"]); ap.add_argument("query", nargs="*")
    ap.add_argument("--category", choices=CATEGORIES); ap.add_argument("--source"); ap.add_argument("--max-seconds", type=float); ap.add_argument("-n", type=int, default=20)
    a = ap.parse_args()
    for it in search(" ".join(a.query), a.category, a.source, a.max_seconds, a.n):
        x = it.get("analysis") or {}
        print(f"{it['name']}  [{it['category']}, {x.get('duration_s', '?')} s, peak {x.get('peak_dbfs', '?')} dB, {it['source']}]\n    {it['path']}")
