---
slug: card-resize
name: Card Resize
category: Motion & effects / Motion Primitives
kind: component
install: npx hyperframes add card-resize
duration_s: n/a
aspect: fits host
tech: []
mood: [clean, product, smooth]
energy: low
pace: medium
tags: [card, resize, expand, panel, detail, ui, shared-element, light-ui]
---
## Look
A white card with a grey thumbnail and the label "PROJECT STATUS / Ready to render" on an off-white page stretches from compact to a wider detail panel, repositioning its contents as it grows. Subtle shadow, understated ease.

## How it's built
- CSS/DOM primitive using a transitions.dev-style resize; layout switches between two measured sizes.
- Variables: `surface` (paper), `accent` (ocean), `elevation` (raised).
- Thumbnail is a placeholder block.
- No fixed duration.

## Use it for
- Expanding a list item into details in a UI walkthrough.
- Status/notification card beat in a software demo.
- "Click to open" moment in a tutorial.
- Pair with a cursor for a click-and-expand sequence.

## Avoid when
- Big dramatic reveals; this is a small UI micro-motion.

## Pairs with
- SFX: Soft whoosh on expand and a gentle click on settle.
- Looks: modal-morph, page-slide
