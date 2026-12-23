# Editor SFX — the "SFX breakdown" sound (analysis, 2026-12-17)

References the user sent (TikTok, 576×1024, kept in ~/Downloads, not in the repo):
- `v24044gl0000d7…` (18 s) and `v26044gc0000d8…` (17 s): "SFX BREAKDOWN" edits with the DAW timeline on screen.
  Labelled sections, about 2 s each: camera shutter + flashbulb + digital camera · swhoosh · riser + whoosh + keyboard
  typing · slash + riser + whoosh · gear + slow motion · flicker · riser + ghost · gear + flicker + riser · riser +
  charging + gear · bip + gear + impact · impact + charging · slow motion + granular whoosh + distortion · impact + riser + slow motion.
- `v24044gl0000d9…` (52 s): "5 sound effects I use every day", talking head. Riser (right before the cut, builds
  tension) → impact (the boom on the cut, the payoff) → whoosh (anything moving on screen) → camera shutter (depth on
  transitions, with light leaks / film burns) → Apple keyboard (with on-screen text, **one click per word**).

## What it measures like
- **Dense, short, layered**: 2-4 events per second, 3 sounds stacked per moment, a new layer every ~2 s.
- **Sits under the picture, not on top**: -26 to -35 dBFS RMS per second in the breakdowns (the loud boom at the end
  of each clip, -4.5 dBFS, is TikTok's own outro, not part of the edit).
- **Bright and dry**: centroid 2-5.8 kHz on shutter / swoosh / keyboard / flicker sections, 1.2-2 kHz on gear +
  slow-motion, ~180-500 Hz on sub impacts. Little reverb — the opposite of the wet tonal Candy set (candy_analysis.md).
- Risers end at their peak where the cut is; impacts land on the cut; slow motion is a pitch/tape drop with a dark tail.

## The set: `engine/editor_fx.py` → source `editor-fx` (279 sounds, all pending review)
All 279 are in category **MY** (user, 2026-12-17); the family stays in the tags. The category column below is the family's natural category.
earshot parts (64 sounds × 3 seeds, `library/sfx/_sources/editor`) + DSP. Family → what it is:

| family (name prefix) | category | how it's made |
|---|---|---|
| camera-shutter | camera | earshot shutters dry / + flashbulb pop / motor-drive burst / flash-charge → shot / digital (focus bip-bip + e-shutter) |
| whoosh | whoosh | earshot whooshes + swishes at 3 speeds; "double" = two offset, panned layers (the swhoosh) |
| riser | riser | 9 earshot risers cut at the peak + filtered pink-noise risers + reversed wet whoosh |
| riser-charging | riser | flash whine (sine sweep 0.6→10 kHz with 50 Hz ripple), power-up saw into a pop, sub swell + whine |
| typing-keyboard | typing | laptop / light / mechanical keys; 3-, 5-, 8-word lines (one click per word, human timing), an 18-key run, softened |
| whoosh-slash | whoosh | blade swish sped up + crack + metal ring |
| mechanical-gear | mechanical | ratchet (normal + low), wind-up (accelerating ticks into a clunk), clockwork, lock-in |
| downer-slowmo | downer | tape-stop on whoosh / impact / hit, half-speed dark "time slow", air swell drop + sub |
| glitch-flicker | glitch | fluorescent / neon / bulb buzz with random on-off gating and switch clicks; settles on or dies |
| horror-ghost | horror | reversed breaths/sighs pitched + chorused + formant, long wet tail; whisper swell |
| ui-bip | ui | sine/square bips: single, double, focus triple, up, down; earshot beeps |
| impact | impact | earshot cinematic impacts + a sub drop (75→30 Hz) under each; whoosh-into-hit |
| whoosh-granular | whoosh | grain clouds (20-70 ms grains, rising then falling density) of whooshes and air |
| glitch-distortion | glitch | impacts / whooshes / glitches through drive + bitcrush + downsample; noise burst |

Measured after render: shutters ~6.5 kHz, keyboard ~4.3 kHz, swoosh ~2.6 kHz, slash ~4.3 kHz, impacts ~0.7 kHz, peaks -1 dBFS.
Not checked by a listening model (earshot's listen extra needs torch, not installed) — judge by ear in review.

## Existing library picks
Tag `editor-pick` + family: up to 8 library sounds per family whose name fits and whose length + brightness are
closest to the family (93 tagged). Thin spots in the library: flicker (0 by name), granular (0 real), gear (6).

## How to use (for the sound step)
- Riser ends exactly on the cut; impact starts on the cut, at -6 to -10 dB under dialogue.
- Whoosh on every on-screen move; shutter (+ flash) on light-leak / film-burn / flash transitions.
- On-screen text: one keyboard click per word as the word appears.
- Stack 2-3 per moment (e.g. riser + whoosh + typing), keep each short, keep the bed dry.
