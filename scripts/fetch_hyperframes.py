"""Fetch every HyperFrames catalog component doc + the full docs site into the brain.

Usage: python scripts/fetch_hyperframes.py
Writes:
  brain/looks/hyperframes/raw/<slug>.md      full component doc (incl. source HTML)
  brain/looks/hyperframes/index.json         structured index (category, vars, libs, duration...)
  brain/docs/hyperframes/<path>.md           HyperFrames product/developer docs
"""
import json, re, sys, concurrent.futures as cf, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BASE = "https://hyperframes.heygen.com"
RAW = ROOT / "brain/looks/hyperframes/raw"
DOCS = ROOT / "brain/docs/hyperframes"
UA = {"User-Agent": "video-editing-engine/0.1"}

def get(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read().decode("utf-8", "replace")

def clean(md):
    """Drop the hosting site's agent/search frontmatter and index banner so the brain holds only content."""
    lines = md.splitlines(keepends=True)
    if lines and lines[0].strip() == "---":
        end = next((i for i in range(1, len(lines)) if lines[i].strip() == "---"), None)
        if end is not None: lines = lines[end + 1:]
    while lines and (not lines[0].strip() or lines[0].startswith(">")): lines.pop(0)
    out = "".join(lines)
    return re.sub(r"\n*This documentation is built and hosted on \[Mintlify\].*\Z", "\n", out, flags=re.S)

def parse_index(text, cat=None, sub=None, out=None):
    out = out if out is not None else []
    for line in text.splitlines():
        if line.startswith("### "): cat, sub = line[4:].strip(), None; continue
        if line.startswith("#### "): sub = line[5:].strip(); continue
        m = re.match(r"- \[(.+?)\]\((https://[^)]+)\): ?(.*)", line)
        if not m: continue
        name, url, desc = m.groups()
        if url.endswith(".txt"):           # nested index
            parse_index(get(url), None, None, out); continue
        if "/catalog/" in url and not url.endswith("/catalog/index.md"):
            out.append(dict(name=name, url=url, desc=desc, category=cat, subcategory=sub))
    return out

def analyze(md):
    info = {}
    m = re.search(r"data-composition-variables='(\[.*?\])'", md, re.S)
    if m:
        try: info["variables"] = json.loads(m.group(1))
        except Exception: info["variables"] = []
    for k in ("duration", "width", "height"):
        m = re.search(rf'data-{k}="([\d.]+)"', md)
        if m: info[k] = float(m.group(1))
    libs = set()
    for lib in ["gsap", "three", "d3", "lottie", "pixi", "matter", "anime", "p5", "tone", "howler", "chart.js", "ogl", "babylon"]:
        if re.search(rf"npm/{re.escape(lib)}[@/]|/{re.escape(lib)}(\.min)?\.js|from ['\"]{re.escape(lib)}", md, re.I): libs.add(lib)
    if re.search(r"<canvas|getContext\(", md): libs.add("canvas")
    if "webgl" in md.lower() or "THREE." in md: libs.add("webgl")
    if re.search(r"<audio|\.mp3|\.wav", md): libs.add("audio")
    if re.search(r"<video", md): libs.add("video")
    info["tech"] = sorted(libs)
    info["fonts"] = sorted(set(re.findall(r'font-family:\s*"([^"]+)"', md)))[:8]
    info["colors"] = [c for c, _ in __import__("collections").Counter(re.findall(r"#[0-9a-fA-F]{6}\b", md)).most_common(6)]
    m = re.search(r"npx hyperframes add ([\w-]+)", md)
    info["install"] = m.group(0) if m else None
    info["files"] = re.findall(r"```\w+ ([\w./-]+)", md)
    return info

def main():
    items = parse_index(get(f"{BASE}/_llms/catalog/catalog.txt"))
    seen, uniq = set(), []
    for it in items:
        slug = it["url"].rstrip("/").split("/")[-1].removesuffix(".md")
        if slug in seen: continue
        seen.add(slug); it["slug"] = slug; it["kind"] = it["url"].split("/catalog/")[1].split("/")[0]; uniq.append(it)
    print(f"{len(uniq)} catalog items")
    def fetch(it):
        p = RAW / f"{it['slug']}.md"
        md = p.read_text() if p.exists() else clean(get(it["url"]))
        p.write_text(md); it.update(analyze(md)); it["raw"] = str(p.relative_to(ROOT))
        it["page"] = it["url"].removesuffix(".md")
        return it
    with cf.ThreadPoolExecutor(8) as ex:
        done = list(ex.map(fetch, uniq))
    (ROOT / "brain/looks/hyperframes/index.json").write_text(json.dumps(done, indent=1))
    # product + developer docs
    docs = re.findall(r"\((https://hyperframes\.heygen\.com/[^)]+\.md)\)", get(f"{BASE}/_llms/docs.txt"))
    def fdoc(u):
        rel = u.split(".com/")[1]; p = DOCS / rel; p.parent.mkdir(parents=True, exist_ok=True)
        if not p.exists(): p.write_text(clean(get(u)))
        return rel
    with cf.ThreadPoolExecutor(8) as ex:
        print(len(list(ex.map(fdoc, docs))), "doc pages")

if __name__ == "__main__":
    main()
