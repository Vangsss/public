---
slug: velocity-throw-snap
name: Velocity Throw Snap
category: Motion Scenes / -
kind: component
install: npx hyperframes add velocity-throw-snap
duration_s: 4
aspect: fits host
tech: [gsap]
mood: [dynamic, product, smooth]
energy: high
pace: fast
tags: [carousel, rail, throw, snap, overshoot, frames, selection, hero-shot]
---
## Look
A rail of dark "Frame" cards whips past on a fast decaying curve, overshoots, and snaps Frame 5 exactly to centre where it lights with a violet border glow and a purple thumbnail; neighbours blur and dim to the sides.

## How it's built
- GSAP custom decaying curve for a five-shot rail with overshoot and snap.
- Variables: `hero_index` (2), `accent`, `card_label_prefix` (Shot).
- Card content is placeholder; thumbnails take images.
- 4 s.

## Use it for
- Selecting one clip from a timeline or storyboard.
- Scrolling through thumbnails and landing on the winner.
- App "pick one" demos.
- Showcase of multiple shots before featuring one.

## Avoid when
- Slow, calm presentations.

## Pairs with
- SFX: Fast whoosh with ticks as cards fly by, thud and glow shimmer on the snap.
- Looks: swipe-rail, focus-swap
