---
slug: mk-placeholder-grid
name: Rounded Media Grid
category: Blocks / -
kind: block
install: npx hyperframes add mk-placeholder-grid
duration_s: 8.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [clean, minimal, apple-style, ordered]
energy: medium
pace: medium
tags: [grid, media, cards, collage, rounded, presentation, stagger, layout]
---
## Look
White canvas with a rounded, shadowed media grid: a large pink gradient tile numbered 1 on the left and two stacked tiles on the right (mint and violet, numbered 2 and 3). Tiles scale in with a stagger, fade from faint to saturated and settle with a slow drift.

## How it's built
- DOM + GSAP (power3.out, sine.out, power2.in), staggered 'box-in' entrance, per-cell inside-scale framing and slow settle.
- 8 s; layouts include 2-up, 3-up, 4-up, 3x2 and hero-plus-two (this default is hero plus two).
- Placeholders show numbered gradients; put images or video into each cell.
- Colours: pink, mint #45d6c8, violet #7d5cff on white.

## Use it for
- Showing multiple screenshots, clips or photos side by side in a recap
- Portfolio or case-study overview montage
- App feature overview with hero shot and two details
- Before / after / result layouts for a product review

## Avoid when
- Videos that need edge-to-edge footage
- Heavily cinematic edits

## Pairs with
- SFX: stacked pop/tick per tile (~0.3-1 s), soft paper slide whoosh, light settle thud.
- Looks: mk-background, mk-specs-list, cuboid-carousel.
