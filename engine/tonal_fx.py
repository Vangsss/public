"""Tonal FX chain — turns clean, dry notes into lush "Candy-style" tonal sound design.

What it does (each trait measured on the Ocular Sounds Candy trailer, see brain/sfx/candy_analysis.md):
  chords        stack notes into voiced chords, with a slight strum
  wet           long convolution reverb from a generated impulse response; highs decay before lows
  swells        reverse the wet sound so it builds for 1-3 s and cuts exactly at the peak
  glides        smooth pitch glides of +/-5..10 semitones
  tonal sweeps  a resonant filter sweeping down and back up through a chord (V shape)
  pluck runs    fast ~0.1 s arpeggios with echo
  mix           chorus + stereo width, glue compression, limiter at -1 dBFS (loud, wide, dense)

  python -m engine.tonal_fx render              -> library/sfx/inbox/candy-fx/  (whole set)
  python -m engine.tonal_fx render --only pluck-run

Raw material: clean earshot notes in library/sfx/_sources/ (scripts/render_tonal_sources.py).
"""
import argparse, json, subprocess, sys
from pathlib import Path
import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve
from pedalboard import Pedalboard, HighShelfFilter, PeakFilter, Chorus, Compressor, Limiter, LadderFilter, Delay, HighpassFilter, Distortion

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "library/sfx/_sources"
OUT = ROOT / "library/sfx/inbox/candy-fx"
SR = 48000
rng = np.random.default_rng(7)

# ---------- basics ----------
def load(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).T.copy()

def src(kind, voice, pitch):
    p = SRC / f"{kind}__{voice}__{pitch.replace('#', 's')}.wav"
    return load(p) if p.exists() else None

def silence(sec): return np.zeros((2, int(sec * SR)), np.float32)

def place(parts, total=None):
    """parts: [(signal, offset_s, gain_db)] -> one signal."""
    end = max(int(o * SR) + s.shape[1] for s, o, _ in parts)
    out = np.zeros((2, max(end, int((total or 0) * SR))), np.float32)
    for s, o, g in parts:
        i = int(o * SR); out[:, i:i + s.shape[1]] += s * 10 ** (g / 20)
    return out

def fade(y, fin=0.0, fout=0.0, curve=2.0):
    y = y.copy(); n = y.shape[1]
    if fin: k = min(n, int(fin * SR)); y[:, :k] *= np.linspace(0, 1, k) ** curve
    if fout: k = min(n, int(fout * SR)); y[:, n - k:] *= np.linspace(1, 0, k) ** curve
    return y

def trim(y, db=-62):
    a = np.abs(y).max(axis=0); thr = a.max() * 10 ** (db / 20)
    idx = np.where(a > thr)[0]
    return y[:, idx[0]: idx[-1] + 1] if idx.size else y

def norm(y, peak_db=-1.0):
    m = np.abs(y).max() + 1e-9
    return (y / m * 10 ** (peak_db / 20)).astype(np.float32)

# ---------- the Candy traits ----------
def chord(voice, pitches, strum=0.025, kind="note", gains=None):
    notes = [src(kind, voice, p) for p in pitches]
    parts = [(n, i * strum, (gains or [0] * len(pitches))[i] - 3 * (i > 0)) for i, n in enumerate(notes) if n is not None]
    return place(parts) if parts else None

def make_ir(t60=4.0, predelay=0.025, bright=0.0):
    """Stereo reverb IR from decorrelated noise in 4 bands with their own decay: lows ring longest, air dies first."""
    n = int((t60 * 1.15 + predelay) * SR); t = np.arange(n) / SR
    bands = [(None, 400, 1.0), (400, 2500, 0.8), (2500, 7000, 0.5 + 0.2 * bright), (7000, None, 0.28 + 0.2 * bright)]
    ir = np.zeros((2, n))
    for lo, hi, k in bands:
        sos = butter(4, [lo, hi] if lo and hi else (hi or lo), btype="band" if lo and hi else ("low" if hi else "high"), fs=SR, output="sos")
        env = np.exp(-6.91 * t / (t60 * k))
        common = rng.standard_normal(n)   # shared part keeps the tail mono-safe; the private part gives the width
        for c in range(2): ir[c] += sosfilt(sos, 0.75 * common + 0.66 * rng.standard_normal(n)) * env
    ir[:, : int(predelay * SR)] = 0
    ir *= np.linspace(0, 1, n) ** 0 * np.clip(np.arange(n) / (0.01 * SR), 0, 1)   # soft onset
    return (ir / np.sqrt((ir ** 2).sum(axis=1, keepdims=True))).astype(np.float32)

def wet(y, t60=4.0, mix=0.45, predelay=0.025, bright=0.3):
    ir = make_ir(t60, predelay, bright)
    w = np.stack([fftconvolve(y[c], ir[c]) for c in range(2)])
    d = np.pad(y, ((0, 0), (0, w.shape[1] - y.shape[1])))
    w *= np.abs(d).max() / (np.abs(w).max() + 1e-9)
    return ((1 - mix) * d + mix * w * 1.4).astype(np.float32)

def widen(y, amount=0.12, chorus=0.3):
    y = Pedalboard([Chorus(rate_hz=0.45, depth=0.25, centre_delay_ms=9, feedback=0.1, mix=chorus)])(y, SR)
    m, s = (y[0] + y[1]) / 2, (y[0] - y[1]) / 2
    s *= 1 + amount
    m *= 1.0
    return np.stack([m + s, m - s]).astype(np.float32)

def reverse_swell(y, length=2.0):
    """Reverse a wet sound so it builds and cuts at its peak."""
    r = trim(y)[:, ::-1]
    r = r[:, -int(length * SR):] if r.shape[1] > length * SR else r
    return fade(r, fin=length * 0.25, curve=1.5)

def glide(y, semitones=7.0, start=0.0, dur=2.0, curve=1.6):
    """Smooth pitch glide by variable-rate playback (pitch and timbre move together, like a tape/varispeed glide)."""
    n = y.shape[1]; t = np.arange(n) / SR
    prog = np.clip((t - start) / dur, 0, 1) ** curve
    rate = 2 ** (semitones * prog / 12)
    pos = np.cumsum(rate); pos = pos[pos < n - 1]
    return np.stack([np.interp(pos, np.arange(n), y[c]) for c in range(2)]).astype(np.float32)

def sweep(y, path=((8000, 0.0), (350, 0.5), (8000, 1.0)), resonance=0.55, block=256):
    """Resonant low-pass sweeping along `path` [(cutoff_hz, position 0..1)] in log-frequency (V shape by default)."""
    f = LadderFilter(mode=LadderFilter.Mode.LPF24, cutoff_hz=path[0][0], resonance=resonance, drive=1.2)
    board = Pedalboard([f]); out = np.zeros_like(y); n = y.shape[1]
    xs, fs = [p for _, p in path], [np.log(c) for c, _ in path]
    for i in range(0, n, block):
        f.cutoff_hz = float(np.exp(np.interp(i / n, xs, fs)))
        out[:, i:i + block] = board(y[:, i:i + block], SR, reset=False)
    return out

def pluck_run(voice, pitches, step=0.1, note_len=0.35):
    parts = []
    for i, p in enumerate(pitches):
        s = src("note", voice, p)
        if s is None: continue
        s = fade(s[:, : int(note_len * SR)], fout=note_len * 0.6)
        parts.append((s, i * step, -1.5 * (i % 2)))
    if not parts: return None
    y = place(parts)
    return Pedalboard([Delay(delay_seconds=0.1875, feedback=0.35, mix=0.3)])(np.pad(y, ((0, 0), (0, SR))), SR)

def master(y, peak=-1.0, glue=True, hp=35, sheen=True):
    chain = [HighpassFilter(cutoff_frequency_hz=hp)]
    if sheen:   # Candy beds sit at ~1.1-2.3 kHz brightness: lift presence + air, tame low-mid mud
        chain += [PeakFilter(cutoff_frequency_hz=300, gain_db=-3, q=0.8), PeakFilter(cutoff_frequency_hz=2500, gain_db=3, q=0.7),
                  HighShelfFilter(cutoff_frequency_hz=5000, gain_db=6), Distortion(drive_db=2)]
    if glue: chain += [Compressor(threshold_db=-20, ratio=2.5, attack_ms=15, release_ms=250)]
    chain += [Limiter(threshold_db=-1.5, release_ms=120)]
    return norm(trim(Pedalboard(chain)(y, SR)), peak)

# ---------- recipes ----------
CHORDS = {
    "Dmaj9": ["D3", "F#3", "A3", "C#4", "E4"], "Dm9": ["D3", "F3", "A3", "C4", "E4"], "Fmaj7": ["F3", "A3", "C4", "E4"],
    "Cadd9": ["C4", "E4", "G4", "D5"], "Dmaj": ["D4", "F#4", "A4", "D5"], "Dm": ["D4", "F4", "A4", "D5"],
}
RUNS = {"Dmaj-up": ["D4", "F#4", "A4", "D5", "F#5", "A5"], "Dm-up": ["D4", "F4", "A4", "C5", "D5", "E5"],
        "Fmaj-down": ["E5", "C5", "A4", "F4", "E4", "C4"], "Cadd9-up": ["C4", "E4", "G4", "D5", "E5", "G4"]}

def r_chord_bloom(voice, ch):
    c = chord(voice, CHORDS[ch]); return None if c is None else master(widen(wet(c, 4.0, 0.45)))
def r_ring_out(voice, ch):
    c = chord(voice, CHORDS[ch], strum=0.04); return None if c is None else master(widen(wet(c, 6.5, 0.55, bright=-0.3)))
def r_reverse_swell(voice, ch, length=2.0):
    c = chord(voice, CHORDS[ch]); return None if c is None else master(widen(reverse_swell(wet(c, 4.5, 0.7), length)))
def r_swell_into_hit(voice, ch):
    c = chord(voice, CHORDS[ch])
    if c is None: return None
    sw = reverse_swell(wet(c, 4.5, 0.75), 1.8); hit = wet(c, 3.5, 0.4)
    return master(widen(place([(sw, 0, 0), (hit, sw.shape[1] / SR - 0.01, -2)])))
def r_pad_bed(pads, ch):
    parts = [(s, 0, -2 * i) for i, (pv, p) in enumerate(zip(pads * 3, CHORDS[ch])) if (s := src("pad", pv, p)) is not None]
    if not parts: return None
    y = fade(place(parts), fin=2.5, fout=2.0)
    y = sweep(y, path=((500, 0), (6000, 0.35), (2500, 1.0)), resonance=0.25)
    return master(widen(wet(y, 5.0, 0.4)))
def r_glide(voice, ch, st):
    c = chord(voice, CHORDS[ch])
    if c is None: return None
    g = glide(np.pad(c, ((0, 0), (0, SR))), semitones=st, start=0.15, dur=2.2)
    return master(widen(wet(g, 4.0, 0.5)))
def r_tonal_sweep(pad, ch, dur=1.6):
    parts = [(s, 0, -2 * i) for i, p in enumerate(CHORDS[ch]) if (s := src("pad", pad, p)) is not None]
    if not parts: return None
    y = place(parts)[:, : int(dur * SR)]
    y = fade(sweep(y, resonance=0.65), fin=0.05, fout=0.2)
    return master(widen(wet(y, 2.5, 0.35)))
def r_pluck_run(voice, run, step=0.1):
    y = pluck_run(voice, RUNS[run], step); return None if y is None else master(widen(wet(y, 3.0, 0.35, bright=0.3)))
def r_sparkle_tail(voice):
    y = pluck_run(voice, ["A4", "C#4" if voice == "x" else "D5", "E5", "F#5", "A5"], step=0.05, note_len=0.5)
    return None if y is None else master(widen(wet(y, 6.0, 0.6, bright=0.6)), glue=False)
def r_sub_rise(pitch, st=7):
    s = src("note", "sub_bass", pitch)
    if s is None: return None
    s = Pedalboard([Distortion(drive_db=6)])(s, SR) * 0.6 + s
    return master(fade(glide(s, st, start=0.1, dur=2.6, curve=1.3), fin=0.3, fout=0.4), hp=20, sheen=False)
def r_tonal_impact(voice, ch):
    sub, c, top = src("note", "sub_bass", "D1"), chord(voice, CHORDS[ch], strum=0.0), src("note", "crotales", "D5")
    parts = [(x, 0, g) for x, g in ((sub, 0), (c, -2), (top, -8)) if x is not None]
    return master(widen(wet(place(parts), 4.0, 0.45)), glue=True) if parts else None

def plan():
    keys = ["felt_piano", "grand_piano", "electric_piano", "harp", "nylon_guitar", "vibraphone"]
    bells = ["celesta", "glockenspiel", "music_box", "kalimba", "crotales"]
    J = []
    for v in keys + ["handpan", "celesta"]:
        for ch in ("Dmaj9", "Dm9", "Fmaj7"): J.append((f"chord-bloom__{v}__{ch}", r_chord_bloom, (v, ch)))
    for v in ("felt_piano", "grand_piano", "electric_piano", "harp"):
        for ch in ("Dmaj", "Dmaj9"): J.append((f"ring-out__{v}__{ch}", r_ring_out, (v, ch)))
    for v in ("felt_piano", "electric_piano", "harp", "vibraphone", "glockenspiel"):
        for ch, L in (("Dmaj9", 2.0), ("Fmaj7", 1.5), ("Dm9", 2.8)): J.append((f"reverse-swell__{v}__{ch}__{L}s", r_reverse_swell, (v, ch, L)))
    for v in ("felt_piano", "electric_piano", "harp", "nylon_guitar"):
        for ch in ("Dmaj9", "Cadd9"): J.append((f"swell-into-hit__{v}__{ch}", r_swell_into_hit, (v, ch)))
    for pads in (["glass"], ["warm"], ["strings"], ["glass", "strings"], ["air", "warm"]):
        for ch in ("Dmaj9", "Dm9"): J.append((f"pad-bed__{'+'.join(pads)}__{ch}", r_pad_bed, (pads, ch)))
    for v in ("electric_piano", "felt_piano", "vibraphone"):
        for st in (7, -7, 10, -9): J.append((f"glide{'+' if st > 0 else ''}{st}st__{v}__Dmaj9", r_glide, (v, "Dmaj9", st)))
    for pad in ("glass", "warm", "strings"):
        for ch in ("Dmaj9", "Fmaj7"): J.append((f"tonal-sweep__{pad}__{ch}", r_tonal_sweep, (pad, ch)))
    for v in bells + ["harp", "nylon_guitar"]:
        for run in RUNS: J.append((f"pluck-run__{v}__{run}", r_pluck_run, (v, run)))
    for v in bells: J.append((f"sparkle-tail__{v}", r_sparkle_tail, (v,)))
    for p, st in (("D1", 7), ("D2", 5), ("A1", 10), ("F2", -7)): J.append((f"sub-glide{'+' if st > 0 else ''}{st}st__{p}", r_sub_rise, (p, st)))
    for v in ("grand_piano", "electric_piano", "felt_piano"): J.append((f"tonal-impact__{v}__Dm9", r_tonal_impact, (v, "Dm9")))
    return J

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("cmd", choices=["render"]); ap.add_argument("--only", default="")
    a = ap.parse_args(); OUT.mkdir(parents=True, exist_ok=True)
    made = skipped = 0
    for name, fn, args in plan():
        if a.only and not name.startswith(a.only): continue
        y = fn(*args)
        if y is None: skipped += 1; continue
        sf.write(OUT / f"{name}.wav", y.T, SR, subtype="PCM_24"); made += 1
    print(f"rendered {made} sounds to {OUT.relative_to(ROOT)} ({skipped} skipped: missing source notes)")

if __name__ == "__main__":
    main()
