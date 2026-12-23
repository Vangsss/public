---
slug: ordered-dither-pass
name: Ordered Dither Pass
category: Motion & effects / Effects
kind: component
install: npx hyperframes add ordered-dither-pass
duration_s: 3.5
aspect: fits host
tech: [canvas, gsap]
mood: [retro, graphic, experimental, techy]
energy: medium
pace: medium
tags: [dither, bayer, noise, posterize, canvas, reveal, pixel, retro]
---
## Look
A solid periwinkle-blue field with a tiny lighter strip at the top, then a fine Bayer-pattern dot texture appears with a ghosted 'RESOLVE' block barely visible inside. As the dither amount falls the image emerges in posterised colour and snaps clean: a blue-to-magenta gradient card reading 'RESOLVE / SIGNAL FROM NOISE' on a near-white page. Starts pure two-tone noise (blue and white), ends crisp.

## How it's built
- Canvas + GSAP; the slotted scene is rasterised once at mount to a reduced-resolution buffer; every frame each output pixel is derived from (source pixel, Bayer threshold, animated dither amount) - stateless and ordered, never error diffusion.
- Variables: matrix 4 (Bayer size), direction in|out (out reverses and holds noise), levels 2, accent green (sheet shows blue), exit none.
- Scene slot: <template data-slot="ordered-dither-pass-scene"> at document level; self-contained inline styles needed.
- 3.5s default.

## Use it for
- Glitchy retro reveal of a title or hero image
- Transition out of a scene dissolving to noise ('out' mode)
- Lo-fi/pixel-art aesthetic videos
- Signal-from-noise motif for AI or data stories

## Avoid when
- Photoreal footage where dithering would hide detail
- Elegant luxury branding

## Pairs with
- SFX: digital static that thins into a clean tone, bit-crush sweep, soft chirps on level steps, final click or lock tone when clean.
- Looks: ascii-render-pass, halftone-dissolve, grid-pixelate-wipe
