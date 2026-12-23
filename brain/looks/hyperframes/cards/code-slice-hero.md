---
slug: code-slice-hero
name: Code Slice Hero
category: 3D / 3D motion
kind: block
install: npx hyperframes add code-slice-hero
duration_s: 8.0
aspect: 16:9 1920x1080
tech: [canvas, webgl]
mood: [clean, editorial, bold, tactile]
energy: medium
pace: medium
tags: [hero, title, headline, flip, tiles, reveal, typography, webgl]
---
## Look
White frame with huge black bold-grotesque text 'MAKE IT'. A cursor-like soft depth field sweeps left to right and flips a grid of tiles cell by cell, showing glitchy vertical slivers at the sweep front, until the rear headline 'MATTER.' fully replaces it. Ends on a calm static hold of the second line.

## How it's built
- Canvas/WebGL tiled surface; each cell flips with a stagger driven by a sweeping depth field. No GSAP dependency listed.
- Variables: headline='MAKE IT', reverseHeadline='MATTER.', direction=left-to-right, sweepDuration=4.2 s, sweepEaseStrength=3, flipDuration=0.75, cursorRadius=210, cursorFalloff=1.4.
- Total 8 s; sweep takes ~4 s so there is a long 3-4 s hold for reading.
- Seek-driven; text rasterised into the tiles, so keep headlines short to stay legible.

## Use it for
- Two-part slogan reveal for a brand film or ad ('Make it' -> 'Matter.')
- Before/after statement in a YouTube essay intro
- Product tagline hero on a landing-page-style video
- Title card that swaps problem for solution wording in a pitch video

## Avoid when
- Long sentences or multi-line copy; tiles fragment the text
- Dark, moody edits since it is a stark white canvas

## Pairs with
- SFX: soft mechanical ticks or card-flip clacks as tiles turn (sync to the sweep, ~0.5-4.5 s), a rising whoosh at sweep start, and a single clean impact/click as the final word lands.
- Looks: follows glass-hero or extruded-logo in a type-driven sequence; precedes mk-progress-stat for a stat after the slogan.
