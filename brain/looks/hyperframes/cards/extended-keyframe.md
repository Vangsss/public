---
slug: extended-keyframe
name: Extended Keyframe
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add extended-keyframe
duration_s: n/a
aspect: fits host (preview is portrait 9:16)
tech: []
mood: [slick, motion-design, kinetic, modern, bold]
energy: high
pace: fast
tags: [easing, motion-blur, slide-in, arrival, motion-design, kinetic, extended-keyframe, text, technique]
---
## Look
White heavy caps on black in a portrait preview: 'EXTENDED' arrives from the side with a horizontal smear (motion blur), is followed by 'KEYFRAME' sliding in lower, and the screen is empty for the remainder. It is a motion-design ease: the element covers most of its travel in the first fifth of the time and creeps the rest, then exits along its arrival vector.

## How it's built
- Mostly a technique/utility: one call per element builds the slide-or-scale tween with the 'never fully lands' ease, exit along arrival vector, and a bundled shutter-blur.
- Blur is an SVG feOffset filter bundled as window.attachMotionBlurFilter, clip-safe (the separate DOM-clone motion-blur component is not).
- Exposes the ease on its own for any tween; reads fps from [data-composition-id][data-fps].
- No declared variables; configure per call (side, distance, scale, duration).
- Gotcha: filter blur is only visible if the element actually moves; static elements stay sharp.

## Use it for
- Fast text arrivals in a hype trailer or product reveal.
- Slide-in of UI cards or labels in a screen-recording explainer.
- Fixing 'robotic' ease on your own GSAP animations: reuse the ease.
- Sequenced two-word title ('EXTENDED' then 'KEYFRAME') for a punchy intro.

## Avoid when
- Static layouts with nothing moving.
- Calm, slow edits; it reads fast and slightly aggressive.

## Pairs with
- SFX: Fast whoosh on each arrival; Soft land thump as the element 'almost' lands; Light swish for the exit along the arrival vector.
- Looks: headline-slam, whip-pan
