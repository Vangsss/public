---
slug: oscilloscope-trace
name: Oscilloscope Trace
category: Showcases / -
kind: block
install: npx hyperframes add oscilloscope-trace
duration_s: 6.0
aspect: 16:9 1920x1080
tech: [audio, canvas, gsap]
mood: [techy, retro, scientific, moody]
energy: low
pace: slow
tags: [oscilloscope, waveform, crt, phosphor, audio-visual, green, canvas, hud]
---
## Look
A dark teal-black screen with a framed graticule on the left, where a bright mint-green dot sweeps a sine wave and leaves a fading phosphor trail that brightens where the beam slows. On the right a mono spec readout lists SOURCE SINE, FREQ 12.0 Hz, TIMEBASE 20 ms/div, VERT 3.0 div pk, PHOSPHOR P1 tau 100 ms, with a small caption. Green and white on near-black; JetBrains Mono.

## How it's built
- Canvas 2D with GSAP, 6 s at 1920x1080, audio track included.
- Variables: waveform ('sine'), frequency (12), amplitude (3), persistenceMs (100), phosphorColor (#5dff8f), sweepRate (5).
- Phosphor decay is closed-form exp(-age/tau), so it is deterministic and seek-safe.
- Font: JetBrains Mono.

## Use it for
- Audio/synth or music-tech videos showing a waveform.
- Science or electronics explainer backdrops.
- Sci-fi/hacker aesthetic title or B-roll.
- Podcast visualiser style loop behind narration.

## Avoid when
- Warm, human subjects; the look is cold and technical.
- Needing real audio-reactive visuals; it is a synthetic waveform.

## Pairs with
- SFX: sine-tone hum or sweeping synth that matches the wave, quiet CRT buzz, small electronic blips on frequency changes.
- Looks: telemetry-hud, segmentation-flood, falling-lines
