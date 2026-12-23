---
slug: cinemagraph
name: Cinemagraph
category: Blocks / -
kind: block
install: npx hyperframes add cinemagraph
duration_s: 10.0
aspect: 16:9 1920x1080
tech: [canvas, gsap, video]
mood: [calm, cozy, atmospheric, minimal]
energy: low
pace: slow
tags: [cinemagraph, loop, steam, photo, video-mask, canvas, seamless, still]
---
## Look
Dark slate scene with a white teacup on a shelf, a pale rectangle (window/poster) behind it and faint caption bars bottom left. Everything is frozen except a little feathered window of steam above the cup that curls and fades in a continuous loop.

## How it's built
- Canvas + GSAP seek-time drawing: the steam is a procedural particle field masked to one region, with a period that divides the 10 s duration so first and last frames match.
- Placeholder scene is drawn in the block; the intended use is to replace it with a freeze-frame still masked over looping video so only one area moves.
- No exposed variables; edit the mask region/scene in the HTML.
- Dev notes in the source explain stacking: looping video base layer, still on top, feathered mask cut-out.

## Use it for
- Cinemagraph still for a cafe, food or lifestyle brand video
- Slow establishing shot with one moving detail (steam, smoke, rain) under a voiceover
- Looping background for an intro title or lower-third
- Paused-moment photo with life added to it, e.g. a travel vlog stills sequence

## Avoid when
- When the render environment cannot handle canvas masks, or when you have real video to simply loop
- Fast-paced edits

## Pairs with
- SFX: quiet room tone, soft kettle or cup clink, gentle ambient music bed; very low level, no hits.
- Looks: hw-frame for a handwritten caption on a still; pairs with mk-specs-list overlay.
