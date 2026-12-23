---
slug: modal-morph
name: Modal Morph
category: Motion Scenes / -
kind: component
install: npx hyperframes add modal-morph
duration_s: 4
aspect: fits host
tech: [gsap]
mood: [smooth, product, clean]
energy: medium
pace: medium
tags: [modal, morph, shared-element, expand, card-to-panel, ui, transition, light-ui]
---
## Look
A tiny white card with an avatar dot and skeleton name on a pale blue-grey page expands into a wide panel, then into a full content panel with three thumbnails and OPEN / DETAILS buttons, with children reflowing smoothly into place. It ends on the full panel.

## How it's built
- GSAP; layouts measured once at mount, container morphs by transform only while keyed children counter-scale and reflow.
- Variables: `from_scale` (1), `expand_at` (1.2 s), `register` (calm), `accent`, `exit`.
- Content is skeleton placeholders; swap in real UI.
- 4 s.

## Use it for
- Click-to-open interaction in an app walkthrough.
- Card to detail view in a product demo.
- "Expanding" a summary into the full report.
- Shared-element style transition between UI states.

## Avoid when
- Non-UI footage.

## Pairs with
- SFX: Soft whoosh with tactile click on open, quiet settle.
- Looks: card-resize, page-slide
