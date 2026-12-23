---
slug: svg-line-draw-loader
name: SVG Line Draw Loader
category: Motion & effects / Motion Primitives
kind: component
install: npx hyperframes add svg-line-draw-loader
duration_s: n/a
aspect: fits host
tech: []
mood: [calm, minimal, designed]
energy: low
pace: medium
tags: [svg, line-draw, loader, stroke, path, draw-on, wave, anime-js]
---
## Look
A white rounded card on light grey shows a single thick black wave-like curve that draws from left to right, and then it rests. Minimal and monochrome, shown with no text.

## How it's built
- SVG stroke-dashoffset timeline in GSAP (Anime.js-style), seekable.
- No variables exposed; replace the path `d` to draw your own shape.
- No assets.
- No fixed duration.

## Use it for
- Draw-on of a logo or signature stroke.
- Loading beat in a minimalist title sequence.
- Line chart trace in a data video.
- Hand-drawn underline or squiggle accent.

## Avoid when
- Multi-stroke drawings; use whiteboard-ink or svg-stroke-trace.

## Pairs with
- SFX: Soft pen scratch or light airy swipe along the path.
- Looks: svg-stroke-trace, whiteboard-ink
