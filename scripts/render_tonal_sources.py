"""Render clean single notes / pads with earshot as raw material for engine.tonal_fx (library/sfx/_sources/)."""
import subprocess, concurrent.futures as cf
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
O = ROOT / "library/sfx/_sources"; O.mkdir(parents=True, exist_ok=True)
VOICES = ["felt_piano", "grand_piano", "electric_piano", "harp", "nylon_guitar", "celesta", "glockenspiel", "music_box", "vibraphone", "kalimba", "handpan", "crotales"]
PITCHES = ["D3", "E3", "F3", "F#3", "G3", "A3", "C4", "C#4", "D4", "E4", "F4", "F#4", "G4", "A4", "C5", "D5", "E5", "F#5", "A5"]
jobs = [(f"note/{v}", p, []) for v in VOICES for p in PITCHES]
jobs += [(f"pad/{v}", p, ["--dur", "9"]) for v in ["warm", "glass", "strings", "air"] for p in ["D3", "F3", "A3", "C3", "D4", "F#3", "E3", "C4", "A2"]]
jobs += [("note/sub_bass", p, ["--dur", "4"]) for p in ["D1", "A1", "D2", "F2", "C2"]]
def run(j):
    sid, p, extra = j
    out = O / f"{sid.replace('/', '__')}__{p.replace('#', 's')}.wav"
    if out.exists(): return "skip"
    r = subprocess.run(["earshot", "make", "--sound", sid, "--pitch", p, *extra, "-o", str(out)], capture_output=True, text=True)
    return "ok" if r.returncode == 0 else f"fail {sid} {p}: {r.stderr.strip()[-120:]}"
with cf.ThreadPoolExecutor(6) as ex: res = list(ex.map(run, jobs))
f = [r for r in res if r.startswith("fail")]; print(len(res), "renders,", len(f), "failed"); print("\n".join(f[:5]))
