---
slug: lt-neon-border
name: Neon Border
category: Motion & effects / Motion Primitives
kind: block
install: npx hyperframes add lt-neon-border
duration_s: 4.8
aspect: 16:9 1920x1080
tech: [gsap]
mood: [slick, broadcast, warm]
energy: medium
pace: medium
tags: [lower-third, name-tag, neon, border, glow, speaker-id, host, broadcast]
---
## Look
A dark grey rounded panel holds "Dr. Maya Chen" in white with a tiny tracked caps role line "HOST - NEUROSCIENTIST". Two arcs of amber light race around its edge and snap from corner to corner with a soft three-layer bloom, then settle into a glowing rim. Designed to overlay footage, shown here on white.

## How it's built
- GSAP + SVG/CSS glow layers, with two travelling arcs.
- Variables: `name`, `role`, `accent` (#cc9149), `movement` (step), `speed` (1.6).
- Font Inter; transparent background so it overlays video.
- 4.8 s at 1920x1080.

## Use it for
- Lower third naming a podcast guest or interviewee.
- Presenter ID at the start of a YouTube tutorial.
- Speaker tags in a panel-discussion edit.
- Premium brand-film name slate.

## Avoid when
- Cluttered b-roll without a dark area behind the card.

## Pairs with
- SFX: Electric zip per arc corner hop, soft whoosh on card entry.
- Looks: logo-sting, testimonial-card
