---
slug: particle-image-reveal
name: Particle Image Reveal
category: Motion Scenes / -
kind: component
install: npx hyperframes add particle-image-reveal
duration_s: 4
aspect: fits host
tech: [canvas, gsap, video]
mood: [magical, techy, cinematic]
energy: medium
pace: medium
tags: [particles, reveal, canvas, logo-reveal, dust, converge, image-reveal, dark]
---
## Look
On a near-black frame a seeded swarm of tiny white-lavender particles converges into view, and a violet "H" tile fades in beneath them; the particle field spreads out and thins until only the clean tile remains. The tile can be any slotted image.

## How it's built
- Canvas 2D particle system with a seeded random generator for deterministic renders, plus GSAP timeline.
- Variables: `density` (med), `direction` (ltr), `accent` (green), `exit`.
- Image/video slot for the revealed asset.
- 4 s.

## Use it for
- Logo reveal for a tech or creative-studio intro.
- Product image reveal with sparkle dust.
- Title reveal in a trailer.
- Transition from nothing into hero image.

## Avoid when
- Bright, clean minimalist brands where noise on dark feels off.

## Pairs with
- SFX: Granular shimmer or magic riser as particles converge, soft boom as it resolves.
- Looks: slit-scan-reveal, logo-sting
