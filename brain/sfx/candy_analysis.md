# Reference analysis — Ocular Sounds "Candy – Tonal SFX" trailer (44 s)

Source: the official trailer on YouTube (Ocular Sounds), analysed 2026-12-17. The audio was fetched only to measure it
and was then deleted. What's kept: measurements in `candy_reference_events.json` (onset, attack, tail, peak, brightness,
pitch, glide, chroma for 26 detected events).

## What the Candy sound is
- **Chords, not notes.** Every event is a stacked harmonic chord. The spectrogram shows octave-spaced partials
  (64 / 128 / 256 / 512 Hz …) up to about 8 kHz. Harmony sits around D, F, C and E, and the closing chord is D major
  (D–F♯–A).
- **Long and wet.** Typical event: 1–3 s. Beds run 8–10 s. Ring-out tails are 1.5–7 s, and the high partials fade
  before the lows, like a natural lowpass decay.
- **Swells with slow attacks.** Many events take 0.9–3.1 s to reach their peak. These are reverse-style or volume
  swells that cut right at the peak (3.6 s, 8.8 s, 11.3 s, 12.9 s, 25.1 s, 29.9 s).
- **Pitch movement.** Glides of ±5 to ±10 semitones: a sub tone rises about 7 semitones (0–3.4 s), a swell climbs about
  10 semitones (12.9 s), and several fall 7–9 semitones (8.8 s, 23 s, 25.1 s).
- **Filter-sweep transitions.** V-shaped sweeps run through the harmonic stack (5.9 s, 8.8 s, 11.3 s, 26.5 s). These
  are tonal whooshes rather than noise whooshes.
- **Fast pluck runs.** Plucks of 80–130 ms in a quick arpeggio or stutter at 24.3–25.0 s, bright to dark.
- **Mix.** Dense, loud (peaks around −1 to 0 dBFS) and wide, with the next sound overlapping the previous tail.
  Brightness is 1.1–2.3 kHz for the beds and over 3 kHz for the sparkle layers.

## How earshot compares (16 targets × 3 takes, scored in `candy_match.json`)
| Candy trait | earshot result | match |
|---|---|---|
| sustained pad bed | 12.6 s warm pad (D3); good length, but darker (516 Hz vs ~1.8 kHz) | partial |
| felt piano / guitar / music box / celesta tones | real voices, but single notes with 1.2–1.4 s tails | partial |
| sparkle / bell shimmer | bright (4.8–5.1 kHz) magic sparkles; nice, but quiet (−24 LUFS) and no tail | partial |
| swells / risers | noise-based ("rise/air", "rise/reverse"); right attack shape but **not tonal** | ✗ |
| chords | earshot plays a single note even when asked for a chord | ✗ |
| pitch glides | `sub-glide-up` rendered a static D2 | ✗ |
| tonal impact | rendered a floor tom | ✗ |
| long ring-out tails (2–7 s) | 0.1–1.4 s (except the pad) | ✗ |

**Conclusion:** earshot has the right instruments (felt piano, harp, celesta, glockenspiel, music box, nylon guitar,
pads), but it makes short, dry UI-sized figures. The Candy character comes from post-processing: chord stacking,
reverse, long reverb, pitch glides and filter sweeps. To get there, use earshot notes (or the CC0 VCSL/VSCO bell and
harp samples already in the inbox) as raw material and process them with pedalboard (reverb, chorus, delay, reverse,
pitch shift, lowpass automation).

The 48 earshot takes are in the review UI under source `earshot-candy`, tag `candy-match`.

## The wet chain (built 2026-12-17): `engine/tonal_fx.py`
Clean earshot notes (`scripts/render_tonal_sources.py`, 269 notes and pads in `library/sfx/_sources/`) go through a chain
built for each Candy trait: chord stacking with a strum, a generated 4-band reverb (lows ring longest, air dies first),
reverse swells cut at the peak, varispeed pitch glides, resonant V-sweeps, 0.1 s pluck runs with echo, then a presence/air
EQ, glue compression and a limiter at −1 dBFS. 123 sounds in 11 families are in review as source `candy-fx`.

Measured against the trailer:
- **Matches:** chords (3–7 notes); tails of 2–4.5 s (pads 13 s); swells peaking 1.6–1.8 s in and cutting at the peak;
  glides land exactly on the asked interval (measured on a single note: +7 → +7.0, −7 → −6.9, +10 → +10.0);
  pluck runs at 0.1 s steps; mono-safe width (1–2 dB lost when folded to mono).
- **Still below Candy:** brightness on most families is 0.6–1.4 kHz against Candy's 1.1–2.3 kHz (pluck runs and sparkles
  2.2–2.4 kHz do match), and the beds sit about 3 dB quieter in RMS. Judge by ear in review; the chain's `master()` sheen
  and the `wet(bright=…)` setting are the dials to turn.
Re-render: `python -m engine.tonal_fx render` (or `--only reverse-swell`).
