---
slug: focus-rack
name: Focus Rack
category: Motion & effects / Camera
kind: component
install: npx hyperframes add focus-rack
duration_s: 3.5
aspect: fits host
tech: [gsap]
mood: [cinematic, shallow-depth, tactile, polished]
energy: medium
pace: medium
tags: [rack-focus, depth-of-field, blur, parallax, cards, vertical, emphasis, before-after]
---
## Look
A tall (portrait-aspect) dark scene with a perspective-tilted white 'WORKSPACE' card reading 'Working copy' crisp in front, a second card ('A...' for Published) soft and dim at the right. Over about 0.7s focus racks: the front card blurs, dims and shifts away while the back card sharpens and slides into focus, with scale and parallax in sync. Dark navy backdrop with violet glow; white cards.

## How it's built
- DOM + GSAP; synchronised blur, dim, scale and parallax across two cards at different apparent depths.
- Variables: label_a 'Draft', label_b 'Published', accent green|blue|violet (default blue).
- Envelope: IN 1.32s (stage reveal, initial focus beat, one 0.7s rack), elastic HOLD with depth drift, OUT 0.42s; 3.5s default; never uses timeScale.
- The preview is a tall 9:16-style frame; the component is host-sized.

## Use it for
- Shift attention from 'before/draft' to 'after/published' in a product or workflow video
- Rack-focus emphasis on a key feature card in an explainer
- Vertical TikTok/Reels product shots with depth feel
- Comparing two options with a cinematic reveal

## Avoid when
- More than two items - it is a single A to B rack
- Flat 2D minimalist styles that reject blur

## Pairs with
- SFX: soft lens-focus whirr or air swoosh during the 0.7s rack, low whoosh into place, subtle settle tick as the back card sharpens.
- Looks: before-after-wipe, pan-stations, drift-hold
