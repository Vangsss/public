---
slug: morph-text
name: Morph Text
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add morph-text
duration_s: 15
aspect: 16:9 1920x1080
tech: [gsap]
mood: [fluid, playful, punchy, bold, modern]
energy: medium
pace: medium
tags: [morph, gooey, svg-filter, word-cycle, text, threshold, liquid, kinetic-type, 15s]
---
## Look
Heavy black rounded sans phrases with a soft drop shadow on white ('Built for what's next.', 'Fast. Focused. Powerful.', 'Your work, amplified.', 'Start free today.' ...) that melt into one another: each word list item blurs and thresholds into the next like liquid. The sheet shows different phrases per frame as it cycles.

## How it's built
- DOM + inline SVG filter (feColorMatrix threshold) with GSAP-driven blur: classic 'gooey' text morph.
- 15 s default (data-duration); editable <li> word list in the HTML, each with optional data-font and data-color; data-morph-speed (1 s per morph) and data-morph-pause (1.5 s hold) set the rhythm.
- Uses filter: drop-shadow and SVG filters, so Chrome rendering is needed.
- No declared variables; edit the list in the HTML.
- Black on white; change colours in the CSS.

## Use it for
- Tagline rotation in an ad or product launch.
- Value-prop montage over a b-roll loop.
- Looping text background for a stream or lyric video.
- Intro that cycles through a channel's topics.

## Avoid when
- Very short slots: each word needs about 2.5 s (1 s morph + 1.5 s hold).
- Highly legible captions; mid-morph frames are blobs.

## Pairs with
- SFX: Liquid squelch or soft bloop at each morph; Subtle whoosh at the cross; Beat-aligned tick on each new phrase.
- Looks: kinetic-type-swap, scramble-reveal
