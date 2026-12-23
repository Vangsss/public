---
slug: halftone-field
name: Halftone Field
category: Surfaces / Texture
kind: block
install: npx hyperframes add halftone-field
duration_s: 10.0
aspect: 16:9 1920x1080
tech: [canvas, gsap, webgl]
mood: [bold, graphic, retro-futuristic, vibrant]
energy: medium
pace: medium
tags: [halftone, dots, led-wall, simplex-noise, shader, plasma, background, neon]
---
## Look
A full-bleed grid of dots on a black frame whose size and colour follow a slowly flowing noise field: broad bands of light blue-violet and acid-yellow green sweep across, with violet loops and dark gaps, like a giant LED wall showing a plasma. Fine dot grid with saturated violet and pale lime highlights. Meant to run under type.

## How it's built
- WebGL shader on canvas with GSAP; 10 s at 1920x1080.
- 11 variables including frequency (2), speed (5), cellSize (54), gamma (12), paletteBias (2), palette1 (#00AAFF), palette2, palette3 (#C2FF67, #6600FF).
- Dots scale by noise brightness; palette stops blend by field value.
- Needs WebGL at render time.

## Use it for
- Animated background behind big title text.
- EDM, gaming or event intro with LED-wall vibe.
- Lyric video or music visualiser background.
- Transitions between sections using brand-coloured dots.

## Avoid when
- Subtle corporate looks.
- Anywhere small text must stay legible over a busy pattern.

## Pairs with
- SFX: pulsing synth pad, bass swell on band sweeps, rhythmic ticks matching dot pulses.
- Looks: plasma, falling-lines, caption-kinetic-slam
