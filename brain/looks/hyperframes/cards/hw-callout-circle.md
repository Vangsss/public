---
slug: hw-callout-circle
name: Scribble Callout Circle
category: Motion & effects / Effects
kind: component
install: npx hyperframes add hw-callout-circle
duration_s: 4.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [handmade, friendly, educational, warm]
energy: medium
pace: medium
tags: [hand-drawn, callout, circle, scribble, label, connector, chalkboard, emphasis]
---
## Look
A chalkboard-green gradient with three 'subject' tiles. Wobbled ellipses draw around each (solid, dashed, fuzzy 'spray'), a yellow scribble hatch fills them, curved connector lines lead out to handwritten labels ('label below', 'dry marker', 'lively!'); labels pop in with momentum and the circles absorb it with a volume-preserving squash. At the end everything fades. White chalk and mustard hatching on deep green.

## How it's built
- DOM/SVG + GSAP helpers: hwCalloutBuild('#id', {scribble, seed, label, labelAt, strokeType, boil}), hwCalloutOn(tl, '#id', t), hwCalloutOff(tl, '#id', t).
- Required wrapper stack: boil / deform / conn-layer / pop - boil owns x/y/rotation, squash owns the deform, label pops on .hw-co-pop.
- hwCalloutOn applies boil internally - do NOT add a host hwBoil call (double-boil).
- Fonts Caveat + Inter; palette #f4f2ec, #ffb020, #35604a, #14231c; 4.0s 1920x1080.

## Use it for
- Circling something on a screenshot or diagram with a handwritten note
- Teacher-style explainers (chalkboard/whiteboard)
- Calling out multiple objects in a product or ingredient breakdown
- Casual commentary videos needing a doodle emphasis

## Avoid when
- Premium minimal brand work
- Moving targets

## Pairs with
- SFX: chalk-circle scribble, little pop on label arrival, soft squash 'boing', quiet pencil hatching sound.
- Looks: hw-arrow, hw-box-label, hw-underline
