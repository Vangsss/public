---
slug: zoom-through-transition
name: Zoom Through Transition
category: Motion & effects / Effects
kind: component
install: npx hyperframes add zoom-through-transition
duration_s: 3
aspect: fits host
tech: [gsap]
mood: [smooth, modern, dimensional]
energy: medium
pace: medium
tags: [transition, zoom, punch-in, scene-change, focal-card, depth, blur, gsap]
---
## Look
A dark slate card labelled "Before" on a pale page zooms toward the camera; its surface dissolves into a lighter grey card carrying heavy white "Zoom Through Transition" text with a blurred middle word. The camera continues through into the next scene, with a darker edge shading on the right. Soft, motion-blurred ease.

## How it's built
- GSAP scale and blur on a focal card, with the next scene scaling in behind it.
- Variables: `from-label` (Before), `to-label`, `depth` (standard), `accent` (blue).
- Scenes are placeholder cards; supply your own scene layers.
- 3 s.

## Use it for
- Dive from an overview slide into a detail scene.
- "Enter the app" transition from a phone/laptop frame into the screen.
- Chapter change in a documentary-style explainer.
- Zoom from logo into the next section.

## Avoid when
- Quick-cut montage edits; the move is deliberately smooth.

## Pairs with
- SFX: Deep rising whoosh with a swell, soft thump on arrival.
- Looks: type-match-cut, whip-pan-cut
