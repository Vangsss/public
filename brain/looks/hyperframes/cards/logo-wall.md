---
slug: logo-wall
name: Logo Wall
category: Data & charts / Data
kind: component
install: npx hyperframes add logo-wall
duration_s: 5.0
aspect: fits host
tech: [gsap]
mood: [trust, clean, modern, dark]
energy: low
pace: medium
tags: [logo-wall, trusted-by, social-proof, grid, customers, lettermarks, stagger, brand]
---
## Look
A dark midnight-blue card headed 'TRUSTED BY TEAMS' (with hairline rules) holding a 6x4 grid of rounded square placeholders, each with a two-letter lettermark (AX, BL, CY...). The tiles fade and scale in cell by cell with a fixed stagger, filling left-to-right, top-to-bottom, then hold fully populated. Dark navy, light grey-white tiles.

## How it's built
- DOM + GSAP primitive; slot-local fade/scale per cell rather than a centre burst.
- Variables: rows 3 (range 2-4), cols 5 (range 3-6), stagger 45 (ms per cell).
- Placeholder lettermarks - swap for real SVG logos.
- 5.0s; deterministic order.

## Use it for
- 'Trusted by' social-proof beat in a SaaS promo
- Sponsor wall or client list in an agency reel
- Collaboration/partner roll call
- Landing-page-style hero video

## Avoid when
- Real logos need replacing - placeholders are generic
- Warm lifestyle content

## Pairs with
- SFX: soft cascading ticks (rising pitch) as tiles land, a gentle swell, quiet pad to hold.
- Looks: avatar-cloud, chart-story, multiplayer-cursors
