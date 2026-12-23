---
slug: hw-underline
name: Squiggle Marks
category: Motion & effects / Effects
kind: component
install: npx hyperframes add hw-underline
duration_s: 4.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [handmade, editorial, simple, friendly]
energy: low
pace: medium
tags: [hand-drawn, underline, strikethrough, bracket, marker, emphasis, text-mark, caveat]
---
## Look
A near-black board with three handwritten lines in white Caveat script: 'underline the point', 'cross this out', 'bracket the aside'. A mustard-gold squiggle underline draws under the first, a double-pass strikethrough scratches through the second, and a curved bracket draws at the left of the third, one after another; they gently boil, then hold. White text on charcoal with one gold accent.

## How it's built
- DOM/SVG + GSAP helpers: hwMarkPath(width, height, 'underline'|'strike'|'bracket', seed) sets the path d; hwMarkOn(tl, '#id', t), hwMarkOff; combine with hwBoil(tl, '#id', {frameDrop 3, seed}).
- Copy the .hw-mark CSS and markup pattern plus the hw-boil helpers.
- Font Caveat; palette #ffb020 gold, #17161a, #f4f2ec; 4.0s 1920x1080.
- Targets are positioned over your text - size the wrapper to the word.

## Use it for
- Emphasising key words in a subtitle/pull-quote
- 'Cross out the old way' correction beats
- Notes-style highlight of text in an explainer
- Marking up a script or document on screen

## Avoid when
- Formal documents requiring neat typography
- Fast hype edits

## Pairs with
- SFX: marker squeak/scratch during the draw, pen tick at the end of the stroke, quick scribble for the strikethrough.
- Looks: hw-callout-circle, hw-arrow, hw-box-label
