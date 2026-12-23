---
slug: focus-swap
name: Focus Swap
category: Product Demo / -
kind: component
install: npx hyperframes add focus-swap
duration_s: 1.5
aspect: fits host
tech: [gsap]
mood: [focused, premium, dark]
energy: low
pace: fast
tags: [focus, swap, comparison, cards, blur, dim, attention, step]
---
## Look
Two dark navy cards, A "Shape the idea / PLAN" and B "Ship the result / LAUNCH", sit side by side with progress bars. A is bright while B is blurred and dim; then attention shifts: A recedes with scale, blur and dimming while B sharpens and takes full focus.

## How it's built
- GSAP tweens of scale, blur and opacity; focus state switches in 1.5 s.
- Variables: `focus` (b), `blurPx` (6), `dim` (0.5).
- Card content is placeholder.
- 1.5 s total, so it is an accent.

## Use it for
- Moving attention from step 1 to step 2 in a process explainer.
- Before/after emphasis.
- Highlighting the chosen plan in a pricing video.
- Alternating focus between two points in a debate segment.

## Avoid when
- More than two items.

## Pairs with
- SFX: Soft rack-focus whoosh, light tonal swell on the new focus.
- Looks: split-tilt-cards, yt-feather-highlight
