---
slug: stagger-lattice
name: Stagger Lattice
category: Motion & effects / Effects
kind: component
install: npx hyperframes add stagger-lattice
duration_s: n/a
aspect: fits host
tech: []
mood: [minimal, calm, tidy]
energy: low
pace: medium
tags: [stagger, lattice, dot-grid, anime-js, reveal, light-ui, grid, gsap]
---
## Look
A white rounded card floats on a light grey background and fills with an 8 by 5 lattice of charcoal rounded squares that pop in with a staggered ripple, then hold completely static. Monochrome, no text, soft drop shadow under the card.

## How it's built
- GSAP implementation of Anime.js v4 stagger-from-grid behaviour; each cell tweened with a 2D grid-based stagger.
- No exposed variables in the index; grid size and stagger are edited in the source.
- No assets or fonts; cells are plain divs.
- Duration not declared, so set the clip length on the host timeline.

## Use it for
- Abstract "loading/building" texture behind a title.
- Pixel/dot-matrix transition filler between sections.
- Visualising a dataset or "many items" count in an explainer.
- B-roll for a coding or design tutorial background.

## Avoid when
- When you need legible content or brand colours without recolouring.

## Pairs with
- SFX: Rolling digital tick-burst or soft rain of clicks spreading across the grid; Gentle low pad swell.
- Looks: stagger-cascade, dynamic-grid
