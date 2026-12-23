---
slug: avatar-cloud
name: Avatar Cloud
category: Motion & effects / Effects
kind: component
install: npx hyperframes add avatar-cloud
duration_s: 5.0
aspect: fits host
tech: [gsap]
mood: [community, social, soft, dark]
energy: low
pace: medium
tags: [avatars, community, network, lettermarks, social-proof, links, hub, builders]
---
## Look
A dark midnight card with a centre label 'COMMUNITY / 50k builders' inside a rounded plate. Ten grey circular lettermark avatars (AK, BM, CR, DL, ES, FT, GN, HP, IV, JO, KQ, LU) arrive one by one around an ellipse, then fine hairline links draw outward from the hub to every avatar and between some pairs. It holds on the finished constellation; greys with varying brightness, no colour accent.

## How it's built
- DOM + SVG + GSAP; staggered avatar arrival, outward SVG link draw, readable climax dwell.
- Variables: avatarCount 10 (range 6-16), showLinks yes|no, label '50k builders'.
- 5.0s; avatars are letter placeholders - swap for images if you have them.
- Hub is layered above links so the label stays legible.

## Use it for
- Community size proof ('50k builders', 'join 10,000 creators')
- Discord/Skool/membership promo
- Team-or-network visualization
- Outro showing 'who is already here'

## Avoid when
- Real faces are expected - placeholders look generic
- Very light-themed brands unless restyled

## Pairs with
- SFX: soft pops with rising pitch as avatars land, airy shimmer for the links drawing out, gentle swell then settle on the hold.
- Looks: logo-wall, multiplayer-cursors, star-rating-fill
