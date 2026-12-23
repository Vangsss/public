"""For each catalog item: download its preview MP4 to a temp dir, sample 6 frames across its length,
tile them 3x2 into brain/looks/hyperframes/sheets/<slug>.jpg (shows motion, not just a still), delete the MP4."""
import json, subprocess, tempfile, urllib.request, concurrent.futures as cf
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
R = ROOT / "brain/looks/hyperframes"
d = json.load(open(R / "index.json"))
tmp = Path(tempfile.mkdtemp())
def run(x):
    out = R / "sheets" / f"{x['slug']}.jpg"
    if out.exists(): return x["slug"], "ok"
    mp4 = tmp / f"{x['slug']}.mp4"
    try:
        mp4.write_bytes(urllib.request.urlopen(urllib.request.Request(x["preview_mp4"], headers={"User-Agent": "vee/0.1"}), timeout=60).read())
        dur = float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",str(mp4)]).strip() or 6)
        fps = 6 / max(dur, 0.5)
        subprocess.run(["ffmpeg","-v","error","-i",str(mp4),"-vf",f"fps={fps},scale=480:-2,tile=3x2:padding=4:color=white","-frames:v","1","-q:v","4","-y",str(out)], check=True)
        return x["slug"], "ok"
    except Exception as e:
        return x["slug"], f"err {e}"
    finally:
        mp4.unlink(missing_ok=True)
with cf.ThreadPoolExecutor(8) as ex: res = list(ex.map(run, d))
bad = [r for r in res if r[1] != "ok"]
for x in d:
    s = R / "sheets" / f"{x['slug']}.jpg"
    x["sheet"] = str(s.relative_to(ROOT)) if s.exists() else None
    if x.get("preview"): x["preview"] = str(Path(x["preview"]).relative_to(ROOT)) if Path(x["preview"]).is_absolute() else x["preview"]
json.dump(d, open(R / "index.json", "w"), indent=1)
print(len(res) - len(bad), "sheets;", bad[:10])
