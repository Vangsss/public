---
slug: split-tilt-cards
name: Split Tilt Cards
category: Motion Scenes / -
kind: component
install: npx hyperframes add split-tilt-cards
duration_s: 4.5
aspect: fits host
tech: [gsap]
mood: [comparison, premium, dramatic]
energy: medium
pace: medium
tags: [comparison, before-after, split, cards, tilt, manual-vs-auto, versus, 3d]
---
## Look
On near-black, a dim grey card "MANUAL" and a violet-glow card "AUTOPILOT" arrive from opposite wings with mirrored book-open tilts under shared perspective. Pill badges (4.2s and 0.3s) spring-pop at the inner edges and the pair floats slightly out of phase.

## How it's built
- GSAP with rotateY on a shared perspective, spring-pop badges and phase-opposed idle floats.
- Variables: `label_a`, `label_b`, `badge_a`, `badge_b`, `accent`.
- Card bodies are skeleton placeholders.
- 4.5 s.

## Use it for
- Manual vs automated (or old vs new) comparison in a product ad.
- Before/after for a workflow or editing time.
- "Us vs them" feature contrast.
- Speed comparison with badges showing times.

## Avoid when
- More than two options.

## Pairs with
- SFX: Whoosh from each side, pop on each badge, low thud when the two cards land.
- Looks: tilt-card, focus-swap
