---
slug: parallax-unzoom
name: Parallax Unzoom
category: Motion & effects / Effects
kind: component
install: npx hyperframes add parallax-unzoom
duration_s: n/a
aspect: fits host
tech: []
mood: [bold, colourful, energetic, playful]
energy: high
pace: fast
tags: [unzoom, grid, reveal, parallax, tiles, reverse, brand, transition]
---
## Look
Starts as a full-frame mustard-yellow card. It scales down from filling the frame while a 5x3 grid of coloured rounded tiles (green, brown, tan, blue, red, purple, grey, navy, cream with white geometric glyphs) parallaxes in from beyond the edges around it, until the yellow tile sits in the centre labelled 'EBAY PLAYBOOK / DISCOVER'. The grid then holds. Saturated blocks on a charcoal background.

## How it's built
- Plain HTML/CSS + JS driven by --pu-progress 0 to 1 on .parallax-unzoom-grid from a paused GSAP timeline.
- Markup: wrap cards in .parallax-unzoom-grid, mark each .parallax-unzoom-card with data-pu-row/data-pu-col, and data-pu-focus="true" on the card that starts full size.
- Tunable CSS variables: --pu-focus-scale (6), --pu-sibling-push (900px), --pu-sibling-fade.
- Reverse of parallax-zoom; duration n/a (~3s in preview).

## Use it for
- Revealing a menu/hub of categories after a title card (brand reveal into grid)
- Opening a feature overview: single card unzooms into many
- Channel intro showing the set of topics/episodes
- Playlist/series reveal

## Avoid when
- Subtle, minimal brands - it is loud and colourful
- When the grid items are real content needing readability

## Pairs with
- SFX: fast reverse whoosh with a pop-out, staggered tile pops (percussive ticks), bass thump when the grid locks, riser into the move.
- Looks: parallax-zoom, logo-wall, pull-back-reveal
