---
slug: grade-split-reveal
name: Grade Split Reveal
category: Motion Scenes / -
kind: component
install: npx hyperframes add grade-split-reveal
duration_s: 6
aspect: fits host
tech: [gsap, video, webgl]
mood: [cinematic, showcase, warm]
energy: medium
pace: slow
tags: [color-grade, before-after, split, lut, cinematic, comparison, reveal, video]
---
## Look
The same illustrated mountain-lake sunset appears twice: flat grey "UNGRADED" on one side and rich purple-to-orange "WARM CINEMATIC" on the other, separated by a hairline edge. The edge sweeps left to right, stops mid-frame so you can compare, then commits and the graded look takes the whole frame.

## How it's built
- GSAP + WebGL colour grading on a video slot; both looks are real HyperFrames grades, not CSS fakes.
- Variables: `look` (warm-cinematic), `split` (62%), `edge` (hairline), `labels` (on).
- Needs a video or image to grade; Helvetica Neue for labels.
- 6 s.

## Use it for
- Before/after of your own colour-grading preset in a tutorial.
- LUT or preset ad showing flat vs graded footage.
- Camera or film-look comparison.
- Showing the finished look of a project.

## Avoid when
- When footage is already stylised and a grade comparison adds nothing.

## Pairs with
- SFX: Soft sweeping whoosh along the edge, subtle low swell when the grade commits.
- Looks: vignette, light-sweep-pass
