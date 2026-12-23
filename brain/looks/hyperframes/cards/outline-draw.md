---
slug: outline-draw
name: Outline Draw
category: Motion Scenes / -
kind: component
install: npx hyperframes add outline-draw
duration_s: 4
aspect: fits host
tech: [gsap]
mood: [techy, clean, highlight]
energy: low
pace: medium
tags: [outline, border, draw-on, conic-gradient, callout, frame, highlight, proof]
---
## Look
On a dark navy card the word "PROOF" sits in white while a bright cyan rounded rectangle outline draws itself clockwise from the top-left, closing cleanly at the start point. It then holds as a hollow frame.

## How it's built
- GSAP animating a conic-gradient border mask; closing is clean.
- Variables: `progress` (100), `thickness` (6), `radius` (24).
- No assets; text is slot content.
- 4 s.

## Use it for
- Frame a UI element or claim in a screen recording.
- Border callout around a thumbnail or screenshot.
- Verification/"proof" box on a statistic.
- Highlight a card in a layout.

## Avoid when
- Soft organic highlighting; use yt-circle-pointer.

## Pairs with
- SFX: Thin tracing zip as the line draws, soft tick on closure.
- Looks: yt-circle-pointer, separator
