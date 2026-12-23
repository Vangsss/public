---
slug: stop-motion-cadence
name: Stop Motion Cadence
category: Motion Scenes / -
kind: component
install: npx hyperframes add stop-motion-cadence
duration_s: 4
aspect: fits host
tech: [gsap]
mood: [handmade, playful, jittery]
energy: medium
pace: medium
tags: [stop-motion, stepped, paper-cut, shapes, boil, squash, 10fps, cadence]
---
## Look
On a pale page a baseline holds four shapes (blue circle, grey square, grey triangle, dark star) that drop in one at a time, land with squash on the line and a small spark, with a slight jitter of the outlines. Motion is quantised to ~10 fps for a stop-motion feel.

## How it's built
- One driver quantises timeline time to floor(t * fps) / fps and feeds all motion; 2-frame boil jitter seeded per step.
- Variables: `fps` (10), `boil` (on), `accent`, `exit`.
- Shapes are token paper cuts; replace with your assets.
- 4 s.

## Use it for
- Stop-motion look for a kids/craft video.
- Lo-fi playful intro or sticker animation.
- Cutout-style explainers with stepped timing.
- Interlude between sections.

## Avoid when
- Smooth premium brand pieces.

## Pairs with
- SFX: Wooden/paper taps on each landing, tiny click for sparks.
- Looks: stitched-text-draw, pendulum-swing
