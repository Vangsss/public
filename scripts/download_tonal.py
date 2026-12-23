"""Download the free tonal ("Candy-style") SFX set: manifest URLs + Sonniss GDC official-mirror samplers of tonal packs.
Files go to library/downloads/tonal/<source>/ then are staged with engine.sfx_ingest."""
import csv, re, subprocess, sys, urllib.parse, urllib.request, concurrent.futures as cf, zipfile
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
D = ROOT / "library/downloads/tonal"
UA = {"User-Agent": "Mozilla/5.0"}
SONNISS = {
 "2017": ["Sound Ex Machina - UI SOUNDS - MUSICAL", "Raconteur", "MatiasMacSD - Piano Zone", "Glitchedtones - Whooshes"],
 "2018": ["3maze - Rise", "Airborne Interface", "Kopeikin - Prepared Piano", "AXmos", "Musical Oddities", "Gamemaster - Magic"],
 "2019": ["3maze - Ac", "Piano Mallet", "Blurry Dreams", "Analog Synth UI", "Scene Switch"],
 "2020": ["Dreamstates", "Heaven", "Trailer Pings", "Effective Trailer Risers", "Smartphone Notification", "Magic SFX Pack"],
 "2016": ["Dreamscapes"],
}
def get(url, out):
    out.parent.mkdir(parents=True, exist_ok=True)
    if out.exists() and out.stat().st_size: return "skip"
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=120) as r: out.write_bytes(r.read())
        return "ok"
    except Exception as e: return f"fail {url} {e}"
jobs = []
for row in csv.DictReader(open(ROOT / "scripts/tonal_manifest.tsv"), delimiter="\t"):
    name = urllib.parse.unquote(row["url"].split("/")[-1])
    sub = urllib.parse.unquote("/".join(row["url"].split("/")[-3:-1])).replace("/", "__") if row["source"] != "wyzowl-sfx-kit" else ""
    jobs.append((row["url"], D / row["source"] / sub / name))
for year, keys in SONNISS.items():
    base = f"http://ftpmirror.your.org/pub/misc/sonniss{year}/individual/"
    try: listing = urllib.request.urlopen(urllib.request.Request(base, headers=UA), timeout=60).read().decode("utf-8", "replace")
    except Exception as e: print("listing fail", year, e); continue
    packs = sorted(set(urllib.parse.unquote(h).rstrip("/") for h in re.findall(r'href="([^"?/][^"]*/)"', listing)))
    for k in keys:
        for p in [p for p in packs if k.lower() in p.lower()][:1]:
            pl = urllib.request.urlopen(urllib.request.Request(base + urllib.parse.quote(p) + "/", headers=UA), timeout=60).read().decode("utf-8", "replace")
            for f in re.findall(r'href="([^"?/][^"]*\.(?:wav|WAV|aif|aiff|flac))"', pl):
                fn = urllib.parse.unquote(f)
                jobs.append((base + urllib.parse.quote(p) + "/" + urllib.parse.quote(fn), D / f"sonniss-{year}" / p / fn))
print(len(jobs), "files to fetch")
with cf.ThreadPoolExecutor(8) as ex: res = list(ex.map(lambda j: get(*j), jobs))
fails = [r for r in res if r.startswith("fail")]; print(len(res) - len(fails), "ok,", len(fails), "failed"); print("\n".join(fails[:5]))
