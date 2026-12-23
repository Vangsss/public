---
slug: cursor-marquee-select
name: Marquee Select Cursor
category: Cursors / -
kind: component
install: npx hyperframes add cursor-marquee-select
duration_s: 3.4
aspect: fits host
tech: []
mood: [product, playful, clean, tutorial]
energy: medium
pace: medium
tags: [selection, photo-grid, marquee, batch-select, counter, cursor, gallery, ui-demo]
---
## Look
A white photo-library card titled 'Summer shoot' on near-black, with a 4x3 grid of colourful illustrated tiles (sunset, mountains, aurora, coffee, harbour houses). The cursor presses and drags a translucent blue rectangle; each tile gets a blue ring and a check badge the instant the rectangle touches it, while a blue pill counts up to '6 selected'. The cursor then steps aside. Bright imagery against dark surround, blue accent.

## How it's built
- DOM sub-composition; #root letterboxes a 1920x1080 library into the host clip.
- Variables: accent '#0a84ff', start_x/start_y 20.5/25.5 and end_x/end_y 57/52 (% of board), pill_label 'selected'.
- Envelope 3.4s: arrive 0-0.5, press 0.62, drag 0.7-2.1, release 2.1, step aside, exit last 0.6s.
- Tile selection is frame-exact against the rectangle edge - good for tight SFX sync.

## Use it for
- Photo/video library or DAM app feature demo
- 'Select multiple clips and export' tutorial moment
- Creator tool promo (batch edit, batch export)
- Tutorial about Finder/Photos productivity

## Avoid when
- You need to show a very custom grid - tiles are baked-in demo art

## Pairs with
- SFX: press click, soft drag rustle, rapid pop-ticks stepping up per selected tile (pitch rising), finish blip on release.
- Looks: cursor-drag-drop, cursor-context-menu, logo-wall
