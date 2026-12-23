---
slug: halftone-dissolve
name: Halftone Dissolve
category: Motion & effects / Effects
kind: component
install: npx hyperframes add halftone-dissolve
duration_s: 3.5
aspect: fits host
tech: [canvas, gsap]
mood: [graphic, print, playful, artistic]
energy: medium
pace: medium
tags: [halftone, dots, dissolve, transition, canvas, scene-change, dot-field, ink]
---
## Look
A white card 'SCENE A - Before' on a pale grey-blue page. Blue halftone ring-dots pop onto a fixed grid smallest-first, spreading outward from the centre and growing until the dot windows merge, then it settles on a lavender card 'SCENE B - After' in electric blue type, with a few stray dot fragments at the screen edge. White, pale blue and indigo ink.

## How it's built
- Canvas + GSAP; radius per dot is a pure function of (grid position, t) from a seeded threshold map; the direction enum orders thresholds.
- Scenes are slots: <template data-slot="halftone-dissolve-a"> and ...-b at document level (img/video stretch to cover); absent slots render token monogram tiles.
- Variables: dot_size medium (small|medium|large), direction ltr, dissolve_at 1.1s, accent green (sheet shows blue), exit none.
- 3.5s default.

## Use it for
- Print/comic-style transition between two scenes
- Dissolving old design to new one with an artsy touch
- Chapter break in a design or art video
- Transforming between two product states

## Avoid when
- Realistic video footage where dots hide faces
- Very short cuts under 1s

## Pairs with
- SFX: printing/stamp pops as dots land (soft ticks, rising density), a gentle swell, light pop when dots merge into scene B.
- Looks: ordered-dither-pass, grid-pixelate-wipe, ascii-render-pass
