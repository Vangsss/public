---
slug: hw-box-label
name: Hand-Drawn Box Label
category: Motion & effects / Effects
kind: component
install: npx hyperframes add hw-box-label
duration_s: 4.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [handmade, friendly, sketchy, educational]
energy: low
pace: medium
tags: [hand-drawn, box, label, annotation, wobble, spring, squash, caveat]
---
## Look
A deep aubergine-purple gradient board with four hand-drawn white rounded boxes, each captioned in handwriting: 'drop entrance' (box drops in and lands with a squash), 'spray stroke' (fuzzy chalk edge), 'label inside', and 'boil lively'. Boxes draw on or drop with a bouncy spring, then boil slightly and fade together at the end. White line art on purple, wobbly and warm.

## How it's built
- DOM/SVG + GSAP helpers: hwWobbleRect, hwBoxBuild('#id', {seed, label}), hwBoxOn(tl, '#id', t), hwBoxOff(tl, '#id', t); copy the CSS markup pattern (wrapper > .hw-bx-deform > .hw-bx-boil > svg + label), CONFIG, hw runtime, spring library and stroke matrix.
- Levers in CONFIG: entrance (draw/drop), strokeType plain|soft|sharp|spray, labelPos above|centre, boil off|calm|lively.
- Helpers own all durations/eases; give each box a unique id; 4.0s 1920x1080.
- Font: Caveat; palette #f4f2ec, #4a3560, #1c1423.

## Use it for
- Boxing a region on screen with a handwritten tag ('Europe', 'this part')
- Teaching/explainer overlays with a sketch feel
- Labelling elements of a diagram or screenshot
- Quick 'highlight this UI area' in casual tutorials

## Avoid when
- Clean enterprise UI demos
- When the box must follow a moving subject

## Pairs with
- SFX: pen scribble as it draws, thud/squash-bounce when dropped, soft pencil tick for the label.
- Looks: hw-callout-circle, hw-underline, hw-arrow
