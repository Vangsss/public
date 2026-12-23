---
slug: menu-morph
name: Menu Morph
category: Motion & effects / Motion Primitives
kind: component
install: npx hyperframes add menu-morph
duration_s: n/a
aspect: fits host
tech: []
mood: [crisp, minimal, app-like]
energy: low
pace: medium
tags: [menu, hamburger, plus-button, morph, fab, actions, ui, chips]
---
## Look
A dark circular button on a light page morphs its hamburger lines into a chevron-like cross and three white pill chips (Text, Image, Audio) pop out below it. Black on white, soft shadows, everything small and centred.

## How it's built
- DOM/CSS morph of line elements plus staggered chip entry (transitions.dev-inspired).
- Variables: `actions` ("Text, Image, Audio"), `tone` (ink), `size` (68).
- No assets; labels are comma separated.
- No fixed duration.

## Use it for
- Show the "create" menu of an app in a tutorial.
- Explain feature options in a product explainer.
- Add-content step in a how-to walkthrough.
- Minimal UI beat between talking-head cuts.

## Avoid when
- Needing a hero moment; it is a UI micro-interaction.

## Pairs with
- SFX: Click on tap, quick sequence of three soft pops for chips.
- Looks: icon-swap, tabs-slide-indicator
