"""Search the HyperFrames look cards.
  python -m engine.looks search "glass title premium"     ranked matches
  python -m engine.looks show glass-shard-title           print the card
  python -m engine.looks build-index                      rebuild brain/looks/LOOKS.md overview
"""
import json, re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
CARDS = ROOT / "brain/looks/hyperframes/cards"
INDEX = ROOT / "brain/looks/hyperframes/index.json"

def cards():
    for p in sorted(CARDS.glob("*.md")):
        t = p.read_text(); yield p.stem, t

def search(q, n=15):
    words = [w for w in re.findall(r"\w+", q.lower()) if len(w) > 1]
    scored = []
    for slug, t in cards():
        low = t.lower(); head = low.split("## look")[0]
        s = sum(low.count(w) + 4 * head.count(w) for w in words)
        if s: scored.append((s, slug, re.search(r"^name: (.*)$", t, re.M).group(1) if "name:" in t else slug))
    for s, slug, name in sorted(scored, reverse=True)[:n]:
        print(f"{s:4}  {slug:40} {name}")

def build_index():
    idx = {x["slug"]: x for x in json.load(open(INDEX))}
    by = {}
    for slug, t in cards():
        m = re.search(r"^mood: \[(.*)\]$", t, re.M); use = re.search(r"## Use it for\n- (.*)", t)
        x = idx.get(slug, {}); by.setdefault(f"{x.get('category')} / {x.get('subcategory') or '-'}", []).append(
            f"| [{x.get('name', slug)}](hyperframes/cards/{slug}.md) | {m.group(1) if m else ''} | {use.group(1) if use else ''} |")
    out = ["# Looks overview", "", f"{sum(len(v) for v in by.values())} HyperFrames looks. Search: `python -m engine.looks search \"...\"`", ""]
    for k in sorted(by):
        out += [f"## {k}", "", "| look | mood | first use |", "|---|---|---|", *by[k], ""]
    (ROOT / "brain/looks/LOOKS.md").write_text("\n".join(out)); print("wrote brain/looks/LOOKS.md")

if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "search"
    if cmd == "search": search(" ".join(sys.argv[2:]))
    elif cmd == "show": print((CARDS / f"{sys.argv[2]}.md").read_text())
    elif cmd == "build-index": build_index()
