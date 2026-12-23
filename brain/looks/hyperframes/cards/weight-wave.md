---
slug: weight-wave
name: Weight Wave
category: Text & captions / Typography & Text
kind: block
install: npx hyperframes add weight-wave
duration_s: 6
aspect: 16:9 1920x1080
tech: [canvas, gsap]
mood: [dynamic, typographic, bold, dark, kinetic]
energy: medium
pace: medium
tags: [variable-font, wave, weight, slant, headline, canvas, typography, crest, kinetic]
---
## Look
White condensed caps on near-black ('PRESSURE MOVES THROUGH TYPE'), light weight by default; a crest of thickness travels along the line, swelling each letter from light to black and leaning it forward as the wave passes, driven purely by wght and slnt font axes. The sheet shows the bold, slanted wave at different positions in each frame.

## How it's built
- Canvas + GSAP, 6 s, 1920x1080 block, custom variable font 'Recursive Wave' (wght + slnt axes).
- Variables: text (max 64), color #f5f5f7, background #0b0b0d, weightFrom 400, weightTo 1000, crestWidth 4, sweepSpeed 0.5, slant -12, direction (ltr / rtl).
- Weight is changed via font axes rather than transforms, so letter widths change and the line reflows smoothly.
- Needs the variable font asset; without it nothing animates.

## Use it for
- Typographic intro or lyric video where a line should 'pulse'.
- Statement text in a design or music channel.
- Rhythmic headline that moves with the beat.
- Backdrop text under a voiceover.

## Avoid when
- Mobile vertical without checking line width.
- When the variable font cannot be shipped.

## Pairs with
- SFX: Rolling bass swell that follows the wave; Soft pulse per crest pass; Airy shimmer.
- Looks: variable-axis-type, per-word-rise
