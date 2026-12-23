"""Render the Candy-matched tonal set with earshot from scripts/candy_targets.json, then measure each
take with the same metrics used on the reference trailer so they can be compared."""
import json, subprocess, sys, concurrent.futures as cf
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT)); from engine.sfx_ingest import analyse
O = ROOT / "library/sfx/inbox/earshot-candy"; O.mkdir(parents=True, exist_ok=True)
T = json.load(open(ROOT / "scripts/candy_targets.json"))
def run(t):
    r = subprocess.run(["earshot", "make", t["want"], "--n", "3", *t["args"], "-o", str(O / f"{t['id']}.wav")], capture_output=True, text=True)
    return t["id"], (r.stdout.strip().splitlines() or [r.stderr.strip()[-200:]])[0]
with cf.ThreadPoolExecutor(6) as ex: res = list(ex.map(run, T))
rows = []
for tid, msg in res:
    takes = sorted(O.glob(f"{tid}*.wav"))
    a = [analyse(p) for p in takes]
    rows.append(dict(id=tid, takes=len(takes), heard_as=msg[:120], **{k: round(sum(x[k] for x in a) / len(a), 2) for k in ("duration_s", "onset_s", "tail_s", "brightness_hz")} if a else {}))
json.dump(rows, open(ROOT / "brain/sfx/candy_match.json", "w"), indent=1)
for r in rows: print(r)
