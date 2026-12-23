---
slug: parallax-zoom
name: Parallax Zoom
category: Motion & effects / Effects
kind: component
install: npx hyperframes add parallax-zoom
duration_s: n/a
aspect: fits host
tech: []
mood: [bold, colourful, energetic, confident]
energy: high
pace: fast
tags: [zoom, grid, parallax, hero-transition, tiles, focus-card, ebay-playbook, scene-change]
---
## Look
A 5x3 grid of rounded colour tiles (green, brown, tan, blue, red, purple, grey, navy, cream, each with a white geometric glyph) with a mustard-yellow centre card 'EBAY PLAYBOOK / DISCOVER' on charcoal. The grid fades in, then the yellow card scales up to fill the frame with a brief motion blur on its text while siblings parallax outward and off-screen, landing on a plain yellow frame with the line 'Inspired by how people discover.' Saturated multi-colour to flat yellow.

## How it's built
- Plain HTML/CSS + JS driven by --pz-progress 0 to 1 on .parallax-zoom-grid from a paused GSAP timeline; inspired by the eBay Playbook hero transition.
- Markup: .parallax-zoom-grid > .parallax-zoom-card with data-pz-row/data-pz-col; data-pz-focus="true" on the focal card.
- Tunable CSS variables: --pz-focus-scale (6), --pz-sibling-push (900px), --pz-sibling-fade.
- Pairs with parallax-unzoom; duration n/a (~3s).

## Use it for
- Zoom into a chosen category/option from a grid ('Discover')
- Transitioning from a menu overview to one topic's scene
- Brand reel scene changes with tiles
- Feature-hub to feature-detail transition

## Avoid when
- Slow, calm pieces
- Content where a swarm of tiles distracts

## Pairs with
- SFX: quick whoosh/push with the zoom, thump on the arrival, staggered tile fade ticks, bright riser then pop at the yellow fill.
- Looks: parallax-unzoom, logo-wall, pull-back-reveal
