"""Editor SFX: the dense, dry "SFX breakdown" sound of short-form edits (camera shutter + flash, swooshes, risers cut
at the peak, keyboard clicks one per word, slashes, gears, slow motion, flicker, ghost, flash charging, bips, sub
impacts, granular whooshes, distortion). Built from earshot parts (MIT) + DSP. See brain/sfx/editor_analysis.md.

    python -m engine.editor_fx parts            # render the earshot parts (3 seeds each) to library/sfx/_sources/editor
    python -m engine.editor_fx render [--only shutter]   # build the families into library/sfx/inbox/editor-fx
"""
import argparse, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt
from pedalboard import (Pedalboard, HighpassFilter, LowpassFilter, PeakFilter, HighShelfFilter, Compressor, Limiter,
                        Distortion, Bitcrush, Resample, Chorus, PitchShift, Delay, Gain)
from engine.tonal_fx import load, place, fade, trim, norm, wet, glide, sweep, silence, SR

ROOT = Path(__file__).resolve().parent.parent
PARTS = ROOT / "library/sfx/_sources/editor"
OUT = ROOT / "library/sfx/inbox/editor-fx"
SEEDS = (1, 2, 3)
rng = np.random.default_rng(11)

EARSHOT = """camera/shutter success/shutter complete/shutter toggle/shutter_open toggle/shutter_shut
keyboard/laptop keyboard/desktop keyboard/mechanical keyboard/space type/light type/mechanical tap/tone
whoosh/fast whoosh/airy whoosh/soft whoosh/blade whoosh/deep whoosh/long whoosh/heavy whoosh/pass swish/zing swish/bright
swish/flick swish/blade dash/air swipe/flick riser/air riser/build riser/dark riser/rush riser/shepard riser/snatch
riser/swell riser/tension rise/reverse rise/air rise/breath rise/hit sub/swell swell/air impact/blast impact/classic
impact/deep impact/punch impact/metal impact/suck hit/crit boom/heavy fall/sub hit/metal delete/snip ratchet/wrench
clock/tick clock/mechanical lock/key switch/power_strip glitch/stutter glitch/crush glitch/burst glitch/dropout
sigh/person gasp/breath countdown/beep menu/move""".split()

# ---------- parts ----------
def part_path(sound, seed): return PARTS / f"{sound.replace('/', '__')}__s{seed}.wav"

def render_parts():
    PARTS.mkdir(parents=True, exist_ok=True)
    jobs = [(s, k) for s in EARSHOT for k in SEEDS if not part_path(s, k).exists()]
    def one(j):
        s, k = j
        r = subprocess.run(["earshot", "make", "--sound", s, "--seed", str(k), "-o", str(part_path(s, k))], capture_output=True, text=True)
        return s, k, r.returncode, r.stderr[-200:]
    with ThreadPoolExecutor(8) as ex:
        bad = [r for r in ex.map(one, jobs) if r[2]]
    for s, k, _, e in bad: print(f"  failed {s} seed {k}: {e.strip()}", file=sys.stderr)
    print(f"parts: {len(jobs) - len(bad)} rendered, {len(bad)} failed, in {PARTS.relative_to(ROOT)}")

def P(sound, seed=1):
    p = part_path(sound, seed)
    return trim(load(p)) if p.exists() else None

# ---------- DSP helpers ----------
def fx(y, *plugins): return Pedalboard(list(plugins))(y, SR)
def mono2(x): return np.stack([x, x]).astype(np.float32)
def t_(sec): return np.arange(int(sec * SR)) / SR
def noise(sec, color="pink"):
    n = rng.standard_normal((2, int(sec * SR)))
    if color == "pink":
        f = np.fft.rfftfreq(n.shape[1], 1 / SR); f[0] = 1
        n = np.fft.irfft(np.fft.rfft(n) / np.sqrt(f), n.shape[1])
    return (n / (np.abs(n).max() + 1e-9)).astype(np.float32)
def band(y, lo, hi, order=2):
    sos = butter(order, [lo, hi], btype="band", fs=SR, output="sos"); return sosfilt(sos, y).astype(np.float32)
def env_exp(sec, decay): t = t_(sec); return np.exp(-t / decay)
def sine_sweep(sec, f0, f1, curve="exp"):
    t = t_(sec); p = t / sec
    f = f0 * (f1 / f0) ** p if curve == "exp" else f0 + (f1 - f0) * p
    return np.sin(2 * np.pi * np.cumsum(f) / SR)
def room(y, mix=0.15, t60=0.5): return wet(y, t60=t60, mix=mix, predelay=0.008, bright=0.4)
def speed(y, rate):  # varispeed: rate <1 = slower + lower
    n = y.shape[1]; pos = np.arange(0, n - 1, rate)
    return np.stack([np.interp(pos, np.arange(n), y[c]) for c in range(2)]).astype(np.float32)
def tape_stop(y, dur=None, end_rate=0.08, curve=1.3):
    """playback slows from 1x to end_rate over dur: the 'slow motion' drop"""
    n = y.shape[1]; dur = dur or n / SR
    t = np.arange(int(dur * SR * 3)) / SR
    rate = 1 - (1 - end_rate) * np.clip(t / dur, 0, 1) ** curve
    pos = np.cumsum(rate); pos = pos[pos < n - 1]
    out = np.stack([np.interp(pos, np.arange(n), y[c]) for c in range(2)]).astype(np.float32)
    return fade(out, fout=min(0.25, out.shape[1] / SR / 3))
def cut_peak(y, keep_tail=0.0):
    """end a riser right at its loudest moment (the edit cuts there)"""
    e = np.abs(y).max(axis=0); k = int(0.01 * SR)
    sm = np.convolve(e, np.ones(k) / k, "same"); i = int(np.argmax(sm)) + int(keep_tail * SR)
    return fade(y[:, : max(i, k)], fout=0.012)
def cap(y, sec, fout=0.6):
    return fade(y[:, : int(sec * SR)], fout=fout) if y.shape[1] > sec * SR else y

def finish(y, peak=-1.0, hp=30, glue=True, bright=0.0, maxlen=None):
    ch = [HighpassFilter(cutoff_frequency_hz=hp)]
    if bright: ch += [HighShelfFilter(cutoff_frequency_hz=4000, gain_db=bright)]
    if glue: ch += [Compressor(threshold_db=-18, ratio=3, attack_ms=3, release_ms=120)]
    ch += [Limiter(threshold_db=-1.2, release_ms=60)]
    y = norm(trim(fx(y, *ch)), peak)
    return cap(y, maxlen) if maxlen else y

# ---------- families (each returns a list of (variant, signal)) ----------
def flash_pop(sec=0.35):
    x = noise(sec, "white"); x = fx(x, HighpassFilter(cutoff_frequency_hz=2500)) * env_exp(sec, 0.045)
    return x * 0.8

def charge_whine(sec=1.6, f0=900, f1=8500, ripple=True):
    s = sine_sweep(sec, f0, f1) * (0.7 + 0.3 * np.sin(2 * np.pi * 50 * t_(sec)) if ripple else 1)
    s = s * np.linspace(0.25, 1, s.size) ** 1.5
    s += 0.06 * noise(sec, "white")[0] * np.linspace(0, 1, s.size)
    return fade(mono2(s * 0.5), fin=0.05, fout=0.02)

def fam_shutter(k):
    out = []
    for s in ("camera/shutter", "success/shutter", "complete/shutter"):
        y = P(s, k)
        if y is None: continue
        out.append((f"{s.split('/')[0]}-dry", room(y, 0.12)))
        out.append((f"{s.split('/')[0]}-flash", room(place([(y, 0, 0), (flash_pop(), 0.012, -9)]), 0.2, 0.8)))
    o, c = P("toggle/shutter_open", k), P("toggle/shutter_shut", k)
    if o is not None and c is not None:
        out.append(("slow-exposure", room(place([(o, 0, 0), (c, 0.18 + 0.1 * k, 0)]), 0.18)))
    y = P("camera/shutter", k)
    if y is not None:  # motor drive: a burst of frames
        out.append(("motor-burst", room(place([(y, i * (0.11 + 0.01 * k), -1.5 * (i % 2)) for i in range(4 + k)]), 0.12)))
        out.append(("flash-charge-shot", room(place([(charge_whine(1.2 + 0.2 * k), 0, -8), (y, 1.25 + 0.2 * k, 0),
                                                   (flash_pop(), 1.26 + 0.2 * k, -8)]), 0.18, 0.9)))
    # digital camera: focus bip-bip + electronic shutter
    b = mono2(np.sin(2 * np.pi * (2600 + 200 * k) * t_(0.06)) * fade(mono2(np.ones(int(0.06 * SR))), 0.004, 0.02)[0])
    e = fx(noise(0.05, "white"), HighpassFilter(cutoff_frequency_hz=3000)) * env_exp(0.05, 0.008)
    if y is not None:
        out.append(("digital", room(place([(b, 0, -6), (b, 0.11, -6), (e, 0.32, -2), (y, 0.32, -6)]), 0.1)))
    return [("camera-shutter", v, finish(x, bright=-4, glue=False, maxlen=3)) for v, x in out]

def fam_swoosh(k):
    out = []
    for s in ("whoosh/fast", "whoosh/airy", "whoosh/blade", "swish/zing", "swish/bright", "dash/air", "swipe/flick"):
        y = P(s, k)
        if y is None: continue
        y = speed(y, [0.92, 1.0, 1.12][k - 1])
        out.append((s.replace("/", "-"), room(y, 0.1)))
    a, b = P("whoosh/fast", k), P("swish/zing", k)
    if a is not None and b is not None:   # the "swhoosh": two layers, offset, panned
        a2 = a * np.array([[1.0], [0.55]]); b2 = b * np.array([[0.55], [1.0]])
        out.append(("double", room(place([(a2, 0, 0), (b2, 0.03, -2)]), 0.12)))
    return [("whoosh", v, finish(x, bright=2)) for v, x in out]

def noise_riser(sec, k):
    n = noise(sec, "pink"); t = t_(sec)
    y = sweep(n, path=((300, 0.0), (2500, 0.7), (11000, 1.0)), resonance=0.35 + 0.1 * k)
    tone = sine_sweep(sec, 110 * k, 880 * k) * (t / sec) ** 2 * 0.25
    y = y * (t / sec) ** 2.2 + mono2(tone)
    return y

def fam_riser(k):
    out = []
    for s in ("riser/air", "riser/build", "riser/dark", "riser/rush", "riser/shepard", "riser/snatch", "riser/tension", "rise/air", "rise/reverse"):
        y = P(s, k)
        if y is None: continue
        out.append((s.replace("/", "-"), cut_peak(y)))
    for sec in (1.0, 2.0):
        out.append((f"noise-{sec:.0f}s", cut_peak(noise_riser(sec + 0.3 * k, k))))
    w = P("whoosh/long", k)
    if w is not None: out.append(("reversed-whoosh", cut_peak(fade(wet(w, 1.6, 0.4)[:, ::-1], fin=0.3))))
    return [("riser", v, finish(x, bright=1)) for v, x in out]

def fam_keyboard(k):
    keys = [P(s, k) for s in ("keyboard/laptop", "type/light", "keyboard/desktop")]
    keys = [x for x in keys if x is not None]
    if not keys: return []
    out = []
    for i, s in enumerate(("keyboard/laptop", "type/light", "type/mechanical", "keyboard/space")):
        y = P(s, k)
        if y is not None: out.append((f"single-{s.split('/')[1]}", room(y, 0.06)))
    # one click per word: a 3-, 5- and 8-word line, human timing, alternating keys, a spacebar now and then
    for words in (3, 5, 8):
        parts, t = [], 0.0
        for w in range(words):
            key = keys[(w + k) % len(keys)]
            parts.append((key, t, -rng.uniform(0, 3))); t += rng.uniform(0.12, 0.24)
        out.append((f"words-{words}", room(place(parts), 0.06)))
    # fast typing run (a whole sentence)
    parts, t = [], 0.0
    for i in range(18):
        parts.append((keys[i % len(keys)], t, -rng.uniform(0, 5))); t += rng.uniform(0.05, 0.11) + (0.12 if i % 6 == 5 else 0)
    out.append(("typing-run", room(place(parts), 0.06)))
    return [("typing-keyboard", v, finish(fx(x, LowpassFilter(cutoff_frequency_hz=9000)), bright=-6, glue=False)) for v, x in out]

def fam_slash(k):
    out = []
    ring = P("hit/metal", k)
    for s in ("whoosh/blade", "swish/zing", "swish/blade"):
        y = P(s, k)
        if y is None: continue
        crack = fx(noise(0.06, "white"), HighpassFilter(cutoff_frequency_hz=4000)) * env_exp(0.06, 0.01)
        parts = [(speed(y, 1.25), 0, 0), (crack, y.shape[1] / SR * 0.5, -6)]
        if ring is not None: parts.append((fx(ring, HighpassFilter(cutoff_frequency_hz=2500)), y.shape[1] / SR * 0.5, -10))
        out.append((s.replace("/", "-"), room(place(parts), 0.18, 0.9)))
    sn = P("delete/snip", k)
    if sn is not None: out.append(("snip-cut", room(speed(sn, 1.1), 0.12)))
    return [("whoosh-slash", v, finish(x, bright=3)) for v, x in out]

def fam_gear(k):
    out = []
    r = P("ratchet/wrench", k)
    if r is not None:
        out.append(("ratchet", room(r[:, : int(1.2 * SR)], 0.12)))
        out.append(("ratchet-low", room(speed(r[:, : int(1.4 * SR)], 0.7), 0.15)))
    tick = P("clock/tick", k)
    if tick is not None:   # a gear winding: ticks speeding up, then a clunk
        parts, t, step = [], 0.0, 0.16
        for i in range(12): parts.append((speed(tick, 0.8 + 0.05 * (i % 3)), t, -i * 0.2)); t += step; step *= 0.86
        lk = P("lock/key", k)
        if lk is not None: parts.append((speed(lk, 0.8), t + 0.02, 0))
        out.append(("wind-up", room(place(parts), 0.15)))
        out.append(("clockwork", room(place([(speed(tick, 0.65 + 0.15 * (i % 2)), i * 0.21, -2 * (i % 2)) for i in range(8)]), 0.15)))
    sw = P("switch/power_strip", k); lk = P("lock/key", k)
    if sw is not None and lk is not None:
        out.append(("lock-in", room(place([(speed(lk, 0.75), 0, 0), (sw, 0.25, -3)]), 0.12)))
    return [("mechanical-gear", v, finish(x)) for v, x in out]

def fam_slowmo(k):
    out = []
    for s in ("whoosh/deep", "whoosh/heavy", "impact/suck", "hit/crit"):
        y = P(s, k)
        if y is None: continue
        y = np.pad(y, ((0, 0), (0, int(0.2 * SR))))
        out.append((f"{s.split('/')[1]}-tapestop", wet(tape_stop(y, dur=y.shape[1] / SR * 0.9, end_rate=0.15 + 0.05 * k), 2.2, 0.35)))
    w = P("whoosh/long", k)
    if w is not None:   # time slows in: half-speed, dark, a long wet tail
        sl = fx(speed(w, 0.45 + 0.05 * k), LowpassFilter(cutoff_frequency_hz=3500))
        out.append(("time-slow", wet(sl, 3.0, 0.45)))
    sub = mono2(sine_sweep(1.6, 90, 28) * env_exp(1.6, 0.6))
    sw = P("swell/air", k)
    if sw is not None: out.append(("drop-in", wet(place([(tape_stop(sw, end_rate=0.2), 0, 0), (sub, 0.05, -2)]), 2.5, 0.35)))
    return [("downer-slowmo", v, finish(x, hp=25, maxlen=4)) for v, x in out]

def fam_flicker(k):
    out = []
    for kind, f0, sec in (("fluorescent", 100, 1.4), ("neon", 120, 1.8), ("bulb", 50, 1.0)):
        t = t_(sec)
        hum = sum(np.sign(np.sin(2 * np.pi * f0 * h * t)) / h ** 1.3 for h in (1, 2, 3, 5))
        buzz = band(hum + 0.4 * rng.standard_normal(t.size), 180, 6000)
        # gate: random on/off flickers, quick at first, settling ("on") or dying ("off")
        g = np.zeros(t.size); i = 0
        while i < t.size:
            on = int(rng.uniform(0.015, 0.09) * SR); off = int(rng.uniform(0.01, 0.12) * SR)
            g[i:i + on] = rng.uniform(0.5, 1); i += on + off
        if k == 2: g[int(0.6 * t.size):] = 0.9
        if k == 3: g *= np.linspace(1, 0, t.size) ** 0.5
        g = np.convolve(g, np.ones(48) / 48, "same")
        clicks = np.zeros(t.size); edges = np.where(np.diff((g > 0.3).astype(int)) == 1)[0]
        for e in edges: clicks[e:e + 60] += rng.standard_normal(min(60, t.size - e)) * np.exp(-np.arange(min(60, t.size - e)) / 10)
        y = mono2(buzz * g * 0.6 + clicks * 0.5)
        y[1] = np.roll(y[1], 30)
        out.append((kind, room(y, 0.12)))
    gl = P("glitch/stutter", k)
    if gl is not None: out.append(("glitch", room(fx(gl, HighpassFilter(cutoff_frequency_hz=400)), 0.1)))
    return [("glitch-flicker", v, finish(x, glue=False)) for v, x in out]

def fam_ghost(k):
    out = []
    for s in ("sigh/person", "rise/breath", "gasp/breath", "swell/air"):
        y = P(s, k)
        if y is None: continue
        r = fade(y[:, ::-1], fin=0.2)   # reversed breath
        g = fx(r, PitchShift(semitones=[-5, -7, 4][k - 1]), Chorus(rate_hz=0.3, depth=0.5, mix=0.6),
               PeakFilter(cutoff_frequency_hz=900, gain_db=5, q=2), HighpassFilter(cutoff_frequency_hz=200))
        out.append((f"{s.split('/')[0]}-reverse", wet(g, 3.5, 0.6)))
    # whisper swell: noise through moving vowel formants
    sec = 1.8; n = noise(sec, "white"); t = t_(sec)
    y = np.zeros_like(n)
    for f, q in ((500, 6), (1500, 8), (2500, 10)):
        y += band(n, f * 0.85, f * 1.15) * 0.6
    y = sweep(y, path=((800, 0), (5000, 0.8), (1500, 1.0)), resonance=0.5) * (t / sec) ** 1.5
    out.append(("whisper-swell", wet(y, 3.5, 0.55)))
    return [("horror-ghost", v, finish(x, hp=120, bright=2, maxlen=3.5)) for v, x in out]

def fam_charging(k):
    out = []
    for sec, f0, f1 in ((1.2, 900, 9000), (2.0, 600, 7000), (0.7, 1500, 10000)):
        out.append((f"flash-{sec:.1f}s", room(charge_whine(sec * (0.9 + 0.1 * k), f0, f1), 0.1)))
    # power charge: low saw rising + filter opening, ends in a pop
    sec = 1.6 + 0.3 * k; t = t_(sec); f = 60 * (8 ** (t / sec))
    saw = 2 * ((np.cumsum(f) / SR) % 1) - 1
    y = sweep(mono2(saw * 0.4), path=((200, 0), (6000, 1.0)), resonance=0.6) * (t / sec) ** 1.2
    out.append(("power-up", room(place([(y, 0, 0), (flash_pop(0.2), sec, -2)]), 0.15)))
    sub = P("sub/swell", k)
    if sub is not None: out.append(("charge-sub", room(place([(cut_peak(sub), 0, -3), (charge_whine(sub.shape[1] / SR * 0.8), 0.2, -6)]), 0.1)))
    return [("riser-charging", v, finish(x, bright=1)) for v, x in out]

def fam_bip(k):
    out = []
    for name, notes in (("single", [(2400, 0.07)]), ("double", [(2000, 0.05), (2000, 0.05)]), ("focus", [(3000, 0.04), (3000, 0.04), (3000, 0.04)]),
                        ("up", [(1500, 0.05), (2250, 0.07)]), ("down", [(2250, 0.05), (1500, 0.07)])):
        parts = []
        for i, (f, d) in enumerate(notes):
            f *= [0.9, 1.0, 1.15][k - 1]
            s = np.sin(2 * np.pi * f * t_(d)) * 0.5 + 0.12 * np.sign(np.sin(2 * np.pi * f * t_(d)))
            parts.append((fade(mono2(s), 0.003, d * 0.5), i * (d + 0.045), 0))
        out.append((name, room(place(parts), 0.08)))
    for s in ("countdown/beep", "menu/move"):
        y = P(s, k)
        if y is not None: out.append((s.replace("/", "-"), room(y, 0.08)))
    return [("ui-bip", v, finish(x, glue=False)) for v, x in out]

def sub_boom(sec=1.6, f0=75, f1=32, decay=0.5):
    t = t_(sec); s = sine_sweep(sec, f0, f1) * np.exp(-t / decay)
    click = fx(noise(0.03, "white"), LowpassFilter(cutoff_frequency_hz=5000))[0] * env_exp(0.03, 0.004)
    s[: click.size] += click * 0.6
    return mono2(fx(mono2(s), Distortion(drive_db=6))[0])

def fam_impact(k):
    out = []
    for s in ("impact/classic", "impact/deep", "impact/punch", "impact/blast", "hit/crit", "boom/heavy"):
        y = P(s, k)
        if y is None: continue
        out.append((s.replace("/", "-"), place([(y, 0, 0), (sub_boom(1.4, 70 + 5 * k, 30), 0, -6)])))
    out.append(("sub-drop", sub_boom(2.0, 85, 28, 0.7)))
    w = P("whoosh/fast", k); b = P("impact/punch", k)
    if w is not None and b is not None:   # whoosh into the hit (the cut lands on the boom)
        out.append(("whoosh-into-hit", place([(w, 0, -3), (b, w.shape[1] / SR * 0.7, 0), (sub_boom(1.2), w.shape[1] / SR * 0.7, -5)])))
    return [("impact", v, finish(wet(x, 1.8, 0.18), hp=25, maxlen=3.5)) for v, x in out]

def granulate(y, sec=1.6, grain=(0.02, 0.07), density=(40, 220, 40), pitch=(-5, 7)):
    """grain cloud: short windowed slices at random positions/pitches, density rising then falling"""
    src = y.mean(axis=0); n = int(sec * SR); out = np.zeros((2, n + SR // 4))
    t = 0.0
    while t < sec:
        p = t / sec; dens = np.interp(p, [0, 0.6, 1], density)
        g = int(rng.uniform(*grain) * SR); pos = int(rng.uniform(0, max(1, src.size - g * 2)))
        rate = 2 ** (rng.uniform(*pitch) / 12)
        idx = pos + np.arange(g) * rate; seg = np.interp(idx, np.arange(src.size), src) * np.hanning(g)
        pan = rng.uniform(0.2, 0.8); i = int(t * SR)
        out[0, i:i + g] += seg * (1 - pan); out[1, i:i + g] += seg * pan
        t += 1 / dens
    return out.astype(np.float32) * (np.hanning(out.shape[1]) ** 0.4)

def fam_granular(k):
    out = []
    for s in ("whoosh/long", "swell/air", "whoosh/airy", "riser/rush"):
        y = P(s, k)
        if y is None: continue
        out.append((s.split("/")[1], room(granulate(y, 1.2 + 0.3 * k), 0.2, 0.8)))
    y = P("whoosh/deep", k)
    if y is not None: out.append(("stutter-pass", room(granulate(y, 0.9, grain=(0.01, 0.03), density=(80, 300, 30), pitch=(-2, 2)), 0.15)))
    return [("whoosh-granular", v, finish(x, bright=2)) for v, x in out]

def crush(y, bits=6, sr=8000, drive=18):
    return fx(y, Distortion(drive_db=drive), Bitcrush(bit_depth=bits), Resample(target_sample_rate=sr), LowpassFilter(cutoff_frequency_hz=9000))

def fam_distortion(k):
    out = []
    for s, bits, srate in (("impact/punch", 6, 8000), ("hit/crit", 5, 6000), ("whoosh/heavy", 7, 11025), ("glitch/crush", 4, 5000), ("riser/snatch", 6, 9000)):
        y = P(s, k)
        if y is None: continue
        out.append((s.replace("/", "-"), crush(y, bits + k - 2, srate, 14 + 4 * k)))
    nb = fx(noise(0.25, "white") * env_exp(0.25, 0.06), Distortion(drive_db=30), Bitcrush(bit_depth=3))
    out.append(("noise-burst", nb))
    return [("glitch-distortion", v, finish(x, glue=False)) for v, x in out]

FAMILIES = dict(shutter=fam_shutter, swoosh=fam_swoosh, riser=fam_riser, keyboard=fam_keyboard, slash=fam_slash,
                gear=fam_gear, slowmo=fam_slowmo, flicker=fam_flicker, ghost=fam_ghost, charging=fam_charging,
                bip=fam_bip, impact=fam_impact, granular=fam_granular, distortion=fam_distortion)

def render(only=""):
    OUT.mkdir(parents=True, exist_ok=True); made = 0
    for fam, fn in FAMILIES.items():
        if only and fam != only: continue
        n = 0
        for k in SEEDS:
            for cat, variant, y in fn(k):
                if y is None or y.size == 0: continue
                sf.write(OUT / f"{cat}__{variant}__{k}.wav", np.clip(y, -1, 1).T, SR, subtype="PCM_24"); n += 1
        print(f"  {fam:10s} {n}"); made += n
    print(f"rendered {made} sounds to {OUT.relative_to(ROOT)}")

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("cmd", choices=["parts", "render"]); ap.add_argument("--only", default="")
    a = ap.parse_args()
    render_parts() if a.cmd == "parts" else render(a.only)

if __name__ == "__main__":
    main()
