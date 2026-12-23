"""Render a Candy-style tonal SFX set with earshot (bells, plucks, piano, swells) into library/sfx/inbox/earshot-tonal/."""
import subprocess, sys, concurrent.futures as cf
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
O = ROOT / "library/sfx/inbox/earshot-tonal"; O.mkdir(parents=True, exist_ok=True)
jobs = [l.rstrip("\n").split("\t") for l in open(sys.argv[1]) if l.strip()]
def run(j):
    kind, what, voice = j
    if kind == "S":
        out = O / f"{what.replace('/', '__')}__{voice}.wav"
        cmd = ["earshot", "make", "--sound", what, "--voice", voice, "-o", str(out)]
    else:
        out = O / f"{what.replace(' ', '_')}.wav"
        cmd = ["earshot", "make", what, "--n", "3", "-o", str(out)]
    if out.exists() or out.with_name(out.stem + "_1.wav").exists(): return "skip"
    r = subprocess.run(cmd, capture_output=True, text=True)
    return "ok" if r.returncode == 0 else f"fail {what} {voice}: {r.stderr.strip()[-160:]}"
with cf.ThreadPoolExecutor(6) as ex: res = list(ex.map(run, jobs))
fails = [r for r in res if r.startswith("fail")]
print(len(res), "jobs,", len(fails), "failed"); print("\n".join(fails[:8]))
