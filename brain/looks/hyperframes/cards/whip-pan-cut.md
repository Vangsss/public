---
slug: whip-pan-cut
name: Whip Pan Cut
category: Motion & effects / Effects
kind: component
install: npx hyperframes add whip-pan-cut
duration_s: 1.2
aspect: fits host
tech: [gsap]
mood: [kinetic, snappy, modern]
energy: high
pace: fast
tags: [whip-pan, transition, motion-blur, scene-change, cut, speed-ramp, lateral, gsap]
---
## Look
A dark navy grid scene with a skeleton card whips sideways with heavy motion blur while a green-tinted scene B, carrying a violet seam line, enters at matched speed and decelerates into place. The whole move is about a second, the catch is crisp and scene B holds.

## How it's built
- GSAP timeline on one shared strip; blur capped and velocity matched at the seam, speed-ramp easing with decelerating catch.
- Variables: `direction` (left), `whip_at` (0.25 s), `accent` (green), `exit` (none).
- Both scenes are slots; the demo uses placeholder cards.
- 1.2 s total, so it is a transition, not a scene.

## Use it for
- Cut between two talking-head segments in a fast YouTube edit.
- Move between features in a quick product montage.
- Beat-synced switch between before/after states.
- Hook-to-body transition in a Short.

## Avoid when
- Slow reflective sequences.

## Pairs with
- SFX: Whoosh with doppler pitch at ~0.25 s, soft impact at the catch; Optional fabric swish layer.
- Looks: chromatic-aberration-wipe, torn-paper-rip
