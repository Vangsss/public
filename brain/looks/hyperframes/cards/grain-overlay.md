---
slug: grain-overlay
name: Grain Overlay
category: Surfaces / Texture
kind: component
install: npx hyperframes add grain-overlay
duration_s: n/a
aspect: fits host
tech: []
mood: [warm, analog, nostalgic, subtle]
energy: low
pace: slow
tags: [film-grain, overlay, analog, texture, css-keyframes, vintage, warmth, finishing]
---
## Look
Over a warm beige-gold gradient the sheet shows a simple 'Grain Overlay' title with 'Adds warmth and analog character' underneath that moves slightly between frames, with fine moving film grain texture on top. It is a finishing layer, not a visual subject: grain is faint at the sheet's resolution. Warm cream, tan and dark brown text.

## How it's built
- Pure CSS keyframe animation (no GSAP, no canvas); 3 KB.
- No variables or duration of its own; inherits from the host.
- Layer it at low opacity with mix-blend-mode (e.g. overlay or soft-light) above your whole composition.
- No assets or fonts.

## Use it for
- Adding analog warmth to any motion-graphics or title sequence.
- Unifying mixed clips with a consistent grain finish.
- Vintage/retro edits.
- Final layer on a lo-fi YouTube aesthetic.

## Avoid when
- Cinematic grades where you already apply real film-grain plugins.
- Heavy compression targets; grain bloats bitrate.

## Pairs with
- SFX: vinyl/tape crackle or light film projector hum under the grain for analog feel.
- Looks: grain-field, ink-bleed-reveal, texture-mask-text
