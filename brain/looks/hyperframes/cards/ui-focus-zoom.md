---
slug: ui-focus-zoom
name: UI Focus Zoom
category: Motion & effects / Camera
kind: component
install: npx hyperframes add ui-focus-zoom
duration_s: 4.5
aspect: fits host
tech: [gsap, video]
mood: [product, focused, clean, modern]
energy: medium
pace: medium
tags: [ui, zoom, focus, halo, app-demo, anchor, camera, screen-recording]
---
## Look
A dark near-black app mock-up (sidebar, three cards, one highlighted in deep blue) appears with one soft settle, then the camera zooms in and pans to an anchored region (about 1.6x) and holds. A diffuse blue focus halo blooms at the anchor as it arrives. The surface is dim and low-contrast in the sheet because the default skeleton is muted dark grey with an indigo block.

## How it's built
- DOM + GSAP camera servo: one world wrapper with translate(x,y) scale(S); anchor offsets are percentages of the world box so no pixel measuring is needed.
- Variables: anchor_x 64, anchor_y 36 (%), zoom 1.6, zoom_at 1.4s, halo show|hide, accent green.
- Pan is clamped so the scaled world always covers the viewport; integer-cycle micro drift ends at zero so the hold is still.
- The surface is a slot (screenshot/video) with a token-styled skeleton default; tech lists video for slotted media. 4.5s.

## Use it for
- Zoom to a specific button or panel in an app screenshot/recording
- SaaS feature highlight ('look at this panel')
- Tutorial emphasis step before a click
- Dashboards: draw attention to one KPI

## Avoid when
- Real, fast-changing screen video where the anchor moves
- Bright, light-themed apps without recolouring

## Pairs with
- SFX: UI settle tick at start, smooth zoom whoosh as the camera pushes, gentle bloom/shimmer on the halo, quiet focus-lock tone on the hold.
- Looks: cursor-zoom-follow, push-in, agent-cursor
