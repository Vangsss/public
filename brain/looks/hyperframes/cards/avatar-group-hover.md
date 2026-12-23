---
slug: avatar-group-hover
name: Avatar Group Hover
category: Motion & effects / Motion Primitives
kind: component
install: npx hyperframes add avatar-group-hover
duration_s: n/a
aspect: fits host
tech: []
mood: [friendly, social, bouncy]
energy: low
pace: medium
tags: [avatars, group, team, hover, falloff, bounce, social, ui]
---
## Look
Four overlapping teal-gradient circular avatars (A to D) with white rims sit centered on a light grey page. A hover pass lifts neighbours by distance falloff and returns with a small bounce. Subtle, soft shadow, nothing else on screen.

## How it's built
- DOM/CSS primitive with distance-based lift and spring-back.
- Variables: `size` (standard), `overlap` (standard), `accent` (blue).
- Letters stand in for real avatar images.
- No fixed duration.

## Use it for
- Show a team or community in an about-us section.
- "Join N creators" callout in a membership promo.
- Collaborator credits near the end of a video.
- Social proof detail inside a landing-page demo.

## Avoid when
- When the faces themselves must be recognisable at small size.

## Pairs with
- SFX: Soft bubble pop or low "boop" per avatar lift.
- Looks: x-follow-card, trust-strip
