---
slug: hw-arrow
name: Hand-Drawn Arrow
category: Motion & effects / Effects
kind: component
install: npx hyperframes add hw-arrow
duration_s: 4.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [handmade, friendly, sketchy, educational]
energy: low
pace: medium
tags: [hand-drawn, arrow, annotation, chalk, wobble, boil, caveat, pointing]
---
## Look
A dark slate-blue gradient board with three white chalk-like arrows drawn on in sequence, each a different style: a rough 'swoop' with a spray texture, a dashed 'gentle' arrow with sharp strokes, and a clean 'straight' soft stroke, each with a handwritten caption (swoop - spray - lively / gentle - sharp / straight - soft - boil off). Each arrow draws, arrives with a small head stretch, jitters slightly while on screen, then fades at the end.

## How it's built
- DOM/SVG + GSAP helpers: hwArrowBuild(selector, {arrowStyle straight|gentle|swoop, strokeType plain|soft|sharp|spray, boil off|calm|lively}), hwArrowOn(tl, selector, time), hwArrowOff(tl, selector, time).
- Each target needs a UNIQUE id (wobble seed and the sharp/spray mask id derive from it).
- Font Caveat; palette #f4f2ec paper tone and #274060 ink (in preview white on blue).
- 'Boil' re-poses every N frames from a seeded hash, so it stays seek-safe; 4.0s, 1920x1080.

## Use it for
- Hand-drawn arrows pointing at parts of a screen recording or diagram
- Explainer videos with a chalkboard/whiteboard feel
- Pointing from a label to an object in a tutorial
- Casual 'look at this' emphasis in vlogs

## Avoid when
- Polished corporate videos
- When arrows must track moving subjects

## Pairs with
- SFX: chalk/marker scribble swoosh during the draw, tiny pop as the head arrives, soft pencil-tap tick.
- Looks: hw-callout-circle, hw-underline, hw-box-label
