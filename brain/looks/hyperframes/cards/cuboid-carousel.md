---
slug: cuboid-carousel
name: Cuboid Carousel
category: 3D / 3D motion
kind: block
install: npx hyperframes add cuboid-carousel
duration_s: 6.7
aspect: 16:9 1920x1080
tech: [canvas, three, webgl]
mood: [premium, techy, sleek, dark]
energy: medium
pace: medium
tags: [carousel, cards, 3d, three-js, ui, ribbon, wave, showcase]
---
## Look
Dark navy-black stage with slab-like bevelled cuboids, each a dark rounded card, tumbling in on a travelling wave: first a big tilted card at upper left, then a chain of slabs rotating edge-on like a folding ribbon, then settling to one flat hero card ('Draft Project Timeline' with 'Planned' and date pills). The final frame empties out to black.

## How it's built
- three.js WebGL on a canvas; a chain of bevelled cuboid meshes animated by a travelling wave, card faces textured with content.
- Variables: cardsJson (content for each card), heroCard=4, count=8, gap=0.01, cuboidWidth=1.7, cuboidHeight=2.4, cuboidDepth=0.14, cornerRadius=0.105.
- Font Inter for card text; ~6.7 s total with a short hold on the hero card.
- Small card text is tiny on the 1920x1080 frame; bump card content size or use few words.

## Use it for
- Feature or task carousel in a SaaS / app promo video
- Cycling through project, course or template cards in a YouTube product walkthrough
- Portfolio or case-study teaser that lands on one hero card
- Dark-mode UI showcase interlude between talking-head segments

## Avoid when
- Text-heavy content, since card copy is small and flips quickly
- Light, playful brands; the look is dark and metallic

## Pairs with
- SFX: slab whooshes and heavy plastic/metal clacks as cuboids tumble (~0.2-2 s), a soft settle thud when the hero card lands, subtle UI blip on the pills.
- Looks: pairs with orbit-card (similar dark card language) or mk-placeholder-grid after it.
