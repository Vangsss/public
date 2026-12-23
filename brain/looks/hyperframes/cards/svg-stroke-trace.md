---
slug: svg-stroke-trace
name: SVG Stroke Trace
category: Motion Scenes / -
kind: component
install: npx hyperframes add svg-stroke-trace
duration_s: 3.5
aspect: fits host
tech: [gsap]
mood: [sleek, neon, graphic]
energy: medium
pace: medium
tags: [svg, stroke, trace, path, line-draw, logo, neon, outline]
---
## Look
On a dark charcoal card a lavender line draws a pair of mountain peaks from its measured length, holds with subtle drift and then fills lightly because the path is closed. Thin glowing strokes against dark.

## How it's built
- GSAP stroke-dashoffset using the measured path length; optional fill for closed paths.
- Variables: `path` (SVG d attribute), `stroke_width` (12), `accent`, `exit`.
- Paste your own logo path into `path`.
- 3.5 s.

## Use it for
- Logo outline trace before filling in.
- Mountain/route line in a travel or outdoors video.
- Graphic stroke for a title sequence.
- Signature or underline draw.

## Avoid when
- Multi-colour illustrations.

## Pairs with
- SFX: Soft laser trace or pen swish while drawing, quiet pop at fill.
- Looks: svg-line-draw-loader, whiteboard-ink
