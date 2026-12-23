---
slug: dart-cursor
name: Dart Cursor
category: Cursors / -
kind: component
install: npx hyperframes add dart-cursor
duration_s: 3.6
aspect: fits host
tech: []
mood: [bold, energetic, stylised, product]
energy: high
pace: fast
tags: [cursor, motion-blur, dart, squash, ui-demo, export, dialog, flyby]
---
## Look
A white 'Export' dialog (video thumbnail, 720p/1080p/4K and MP4/MOV/GIF segmented controls, Cancel and 'Export video') on near-black. A bold black outlined arrowhead dives in from the top-right with motion blur, lands on 4K, then snaps to Export video, squashing on each click; the button reads 'Exporting...' then 'Exported' with a check as the dart whips away. Black/white with minimal colour, punchy, fast.

## How it's built
- DOM-based sub-composition (no tech tagged) with a drawn motion-blur smear and squash/stretch.
- Variables: tone dark|light, target_x/y 34/58, target2_x/y 64/46, enter_from right, exit_to, blur 0-1.5.
- The arrowhead rotates to face its travel direction and relaxes upright when parked.
- 3.6s envelope; both clicks cause a same-frame UI response.

## Use it for
- Product teaser where a quick, confident UI action matters (export, publish, deploy)
- Energetic app promo with snappy cursor movement
- Social ad opening with an arrow slamming onto a button
- Explainer beat that drives the eye to one control

## Avoid when
- Calm educational tutorials - the motion is aggressive
- If you need a realistic OS cursor

## Pairs with
- SFX: fast whoosh on entry, clicky thock on each press, light riser during 'Exporting', success ding at 'Exported', short swish on exit.
- Looks: oversized-cursor, press-ripple, agent-cursor
