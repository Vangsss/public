---
slug: stagger-cascade
name: Stagger Cascade
category: Motion & effects / Effects
kind: component
install: npx hyperframes add stagger-cascade
duration_s: 4
aspect: fits host
tech: [gsap]
mood: [clean, techy, orderly]
energy: low
pace: medium
tags: [stagger, grid, tiles, cascade, reveal, numbered, dark-ui, gsap]
---
## Look
Eight rounded navy tiles numbered 01-08 sit inside a dark slate panel on a near-black navy background; each tile has a thin blue underline and white numerals. They fade and drift into a 3-column grid one after another at an even cadence, then the whole grid holds perfectly still. No camera, no overshoot; the ordered arrival is the only motion.

## How it's built
- Pure DOM + GSAP timeline; one tween per tile with an even `stagger` offset, fade plus short translate.
- Variables: `itemCount` (6), `stagger` (60 ms between tiles), `direction` (up).
- No assets or fonts required; tile labels are generated numbers, so swap the markup for your own content.
- Preview shows 8 tiles though default is 6, so check the count in your instance.

## Use it for
- Reveal a numbered list of tips/steps (01-06) in a tech explainer.
- Intro grid of topics covered in a YouTube tutorial.
- Feature grid reveal in a SaaS promo before zooming into one tile.
- Background filler panel for a "what's in this course" beat.

## Avoid when
- When tiles need real content (icons, copy); use grid-card-assemble instead.

## Pairs with
- SFX: Soft tick or pluck per tile at each stagger step (~60 ms apart), pitched upward; Light airy swell under the whole 0.5 s cascade.
- Looks: grid-card-assemble, stagger-lattice
