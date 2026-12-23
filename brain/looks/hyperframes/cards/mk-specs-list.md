---
slug: mk-specs-list
name: Specs Checklist
category: Blocks / -
kind: block
install: npx hyperframes add mk-specs-list
duration_s: 8.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [clean, minimal, informational, apple-style]
energy: low
pace: medium
tags: [list, specs, checklist, traits, lower-third, underline, overlay, apple-style]
---
## Look
Left-aligned checklist on white: bold labels (Design, Typography, Motion, Color, Shapes) each followed by a grey descriptor, with a thin teal-blue underline sweeping under each row. Rows slide in staggered from the top, then hold. A dark scheme exists for use over footage.

## How it's built
- DOM + GSAP (power3.out slide-in, power2 underline sweep, power2.in exit). Rows staggered in order.
- 8 s; CONFIG in the HTML holds scheme (light ink rows / dark white rows for footage) and a rows array of {label, value}; accent #0071e3.
- Built to overlay footage or a board; the preview is white because the plate is white.
- Text small relative to frame; expand font size when overlaying on video.

## Use it for
- Spec or feature list over product footage in a review video
- Traits/benefits bullet reveal in a brand film
- Rule list or checklist in a how-to video (e.g. five principles)
- Left-third info panel over B-roll in a keynote-style edit

## Avoid when
- Long paragraphs
- Busy footage without darkening; text can lose contrast

## Pairs with
- SFX: subtle slide ticks per row (~0.3 s intervals), light underline swish, quiet UI blips.
- Looks: mk-progress-stat, mk-placeholder-grid, mk-background.
