---
slug: grid-pixelate-wipe
name: Grid Pixelate Wipe
category: Motion & effects / Effects
kind: component
install: npx hyperframes add grid-pixelate-wipe
duration_s: n/a
aspect: fits host
tech: []
mood: [digital, playful, bold, retro]
energy: high
pace: fast
tags: [grid-wipe, pixelate, transition, squares, scene-change, stagger, glitchy, tiles]
---
## Look
A purple-blue gradient 'Scene A' title card is overlaid with a 16x9 grid of black squares that scale up in a staggered pattern until the frame is covered in black, then shrink away in a scatter to reveal a pink-red gradient 'Scene B'. Mid-wipe frames show a screen of black tiles with pink edges. Black cells over vivid gradient scenes.

## How it's built
- DOM + GSAP; animate .grid-cell scale 0 to 1 (cover) then 1 to 0 (reveal) using GSAP stagger with a 'from' pattern.
- Customise COLS/ROWS (default 16x9) in the script, --grid-color (default black), stagger from 'center' (radial), 'edges' (inward) or 'random' (scatter).
- No registered variables, no declared duration (host-defined).
- Scenes shown are placeholder gradients.

## Use it for
- Scene transition for gaming, tech or retro-styled videos
- Glitchy digital reveal into a new segment
- Beat-synced transition with a dancing tile pattern
- TikTok/Reels transition between topics

## Avoid when
- Premium minimal brands - the pixel grid is loud
- Content where black tiles would hide key info mid-transition

## Pairs with
- SFX: digital glitch/bit-crush swell, quick random pixel ticks during the scatter, short low hit when fully covered, bright whoosh on the reveal.
- Looks: halftone-dissolve, ordered-dither-pass, directional-wipe
