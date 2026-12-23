---
slug: grid-card-assemble
name: Grid Card Assemble
category: Motion Scenes / -
kind: component
install: npx hyperframes add grid-card-assemble
duration_s: 4.5
aspect: fits host
tech: [gsap]
mood: [clean, product, airy]
energy: low
pace: medium
tags: [feature-grid, cards, icons, capabilities, assemble, stagger, light-ui, line-icons]
---
## Look
On a pale blue-white page, white cards with thin lavender line icons and tracked caps labels (PERMISSIONS, AUDIT TRAIL, DEPLOY, SEARCH, DRAFTS, CITATIONS) appear one at a time, each icon drawing on, and snap into a 3 by 2 grid. It then holds perfectly still.

## How it's built
- GSAP: icon stroke draw-on, fade plus short slide into each slot.
- Variables: `items` (comma list), `layout` (grid/list), `columns` (0 auto), `cues`, `accent`.
- Mono labels; `cues` aligns cards with narration.
- 4.5 s.

## Use it for
- Feature list in a SaaS promo, one card per VO phrase.
- "What you get" in a course trailer.
- Capabilities overview for an AI tool.
- Chapter overview card in a tutorial.

## Avoid when
- Dark cinematic content; the default is bright.

## Pairs with
- SFX: Soft tick/pop per card, gentle pen-stroke sound for the icons.
- Looks: stagger-cascade, constellation-hub
