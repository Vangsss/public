---
slug: mk-background
name: Minimal Gradient Background
category: Blocks / -
kind: block
install: npx hyperframes add mk-background
duration_s: 10.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [clean, minimal, soft, modern]
energy: low
pace: slow
tags: [background, gradient, presentation, minimal, frosted-glass, pastel, card-mask, apple-style]
---
## Look
Almost-white backdrop with two soft radial blobs: pink at upper left and mint-teal at lower right, drifting slowly. The frame then shrinks into a rounded card with drop shadow on a pale grey stage (the 'bar mask'), and later grows back out to full-bleed. Optional frosted-glass mode.

## How it's built
- DOM/Canvas with GSAP (sine.inOut drift, power3.inOut for card mask). Two radial blobs over a base colour; rounded-card mask animates in/out.
- 10 s; CONFIG holds scheme (light/dark), drift, animationIn/Out, blob1/blob2 (position, radius, opacity) and a bar mask (demo plays full-bleed -> card -> full-bleed; x=240, y=140, width=1440...). Base #f5f5f7, blobs #ff7ac8 / #45d6c8.
- Not exposed as composition variables; edit CONFIG in the HTML.
- Designed as a backdrop under the other mk-* blocks.

## Use it for
- Presentation-style backdrop under text and stat blocks in a keynote look
- Soft pastel stage for product shots or screen recordings placed inside the rounded card
- Lower-energy background for a talking-head explainer
- Chapter cards in a minimal brand video

## Avoid when
- Dark or high-energy edits
- When you need a flat colour only

## Pairs with
- SFX: very soft whoosh/slide as the card shrinks and grows, subtle ambient pad, light UI tick; keep quiet.
- Looks: mk-placeholder-grid, mk-progress-stat, mk-specs-list (all designed to sit on it).
