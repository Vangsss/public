---
slug: hw-boil
name: Hand-Drawn Boil
category: Motion & effects / Effects
kind: component
install: npx hyperframes add hw-boil
duration_s: 4.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [handmade, sketchy, animated, playful]
energy: low
pace: medium
tags: [hand-drawn, boil, jitter, wobble, chalk, helpers, annotation, stroke-textures]
---
## Look
A near-black board showing demo annotations: two wobbled ellipses (dashed 'sharp' stroke and a soft 'spray' stroke, each labelled 'STROKE ... BOIL CALM') and a curved arrow with the handwritten words 'the boil' ('BOIL LIVELY'). Each draws on with a pen-like ease; once placed, the lines shimmer by re-posing every few frames like hand-animated line boil. Off-white chalk lines on #17161a with a periwinkle accent.

## How it's built
- DOM/SVG + GSAP helper library: hwOnUpdate dispatcher, hwHash (seeded), hwBoil(tl, selector, {amp, rot, frameDrop, seed}), hwWobbleEllipse path generator, hwBoilPose (off/calm/lively over frameDrop 3), hwStrokeTypes/hwDrawOn (plain/soft/sharp/spray) and hwPenEase.
- Seek-safe: pose derives from timeline time quantised to every N frames through a seeded hash. frameDrop 3-4 = classic boil, 1 = frantic.
- Fonts Caveat + Inter; 4.0s 1920x1080; the other hw-* components depend on these helpers (copy them alongside).
- Gotcha: do not double-apply boil on components that already boil internally (e.g. callout).

## Use it for
- Foundation for adding hand-drawn jitter to any annotation or shape
- Chalkboard/whiteboard explainers needing authentic line boil
- Sketchy lower-thirds and doodle overlays
- Style frames for a hand-made channel look

## Avoid when
- It is a helper library, not a finished scene - use hw-arrow/hw-box-label for ready visuals
- Clean corporate looks

## Pairs with
- SFX: pencil-on-paper scratch as lines draw, quiet chalk tick on each pose change, soft pop when the label lands.
- Looks: hw-arrow, hw-callout-circle, hw-underline
