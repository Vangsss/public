---
slug: filmed-screen
name: Filmed Screen
category: Surfaces / HTML-in-Canvas
kind: component
install: npx hyperframes add filmed-screen
duration_s: n/a
aspect: fits host
tech: [canvas, webgl]
mood: [lo-fi, tactile, cinematic, analogue]
energy: medium
pace: medium
tags: [camera-lens, screen-filmed, led-subpixels, depth-of-field, vignette, chromatic, focus-rack, html-in-canvas]
---
## Look
Your DOM scene rendered as if a camera was filming a monitor: the sheet shows a purple 'lumen.' search page with a heavy dark vignette, visible LED pixel grid, chromatic fringing and moire, then a zoom and tilt toward the search box as 'how do cameras focus' types in with a shallow depth of field. Mostly white screen with violet logo and black edges; the focus pulls between elements.

## How it's built
- Rendering: canvas with layoutsubtree (HTML-in-Canvas) plus a WebGL lens pass; needs Chrome with HTML-in-Canvas (HyperFrames renderer has it), renders slower on one worker.
- API: HFFilmedScreen.mount({canvas, shots, rack, vignette, aberration, led, curve, fadeOut, zIndex}); shots list has until, palette, invert, tilt, tiltTo, zoom, blur, center, focus, transition, glide.
- Defaults: rack 0.3 s, vignette 1.0, aberration 2.2, led 0.45, curve 0.15, glide 1.2 s.
- Scene goes inside .hf-filmed-screen-scene with an explicit pixel size; keep the <canvas layoutsubtree> in the HTML or frames render blank.
- No duration of its own; follows the host composition.

## Use it for
- Giving a flat screen UI or website demo a 'filmed from a monitor' realism.
- Found-footage or retro-tech intro showing someone searching.
- Focus racks between UI elements in a product teaser.
- Per-shot colour-graded palettes for stylised screen recordings.

## Avoid when
- Fast, cheap renders; it is slow and needs HTML-in-Canvas support.
- Clean crisp UI where you want pixel-perfect legibility.

## Pairs with
- SFX: low electronic hum, mouse/keyboard clicks, a soft lens-focus whirr on each rack, subtle camera-shutter tick on cuts.
- Looks: typed-prompt, vfx-iphone-device, rack-focus
