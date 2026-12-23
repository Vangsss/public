---
slug: vfx-shatter
name: Shatter
category: Surfaces / HTML-in-Canvas
kind: block
install: npx hyperframes add vfx-shatter
duration_s: 12.0
aspect: 16:9 1920x1080
tech: [canvas, gsap, three, webgl]
mood: [dramatic, techy, bold, premium]
energy: high
pace: fast
tags: [shatter, explode, particles, transition, three-js, glass, title-reveal, dark]
---
## Look
A dark app scene ('Everything you loved. Now 10x faster.' with grouped bars and a gradient Start Creating button) cracks and explodes: a radial crack pattern appears mid-frame, then the scene breaks into flying shards that tumble away to reveal a calm new card 'HTML is Video' with stats 10x, 50%, 99.99% and a mint View Catalog button. Dark navy with sky-blue, mint and violet accents.

## How it's built
- three.js WebGL with fragmentation geometry over a live DOM texture; Inter; 12 s at 1920x1080.
- No variables; edit both scenes (before and after) and impact point in the 38 KB source.
- Shards scatter with physics-like easing and fade to reveal scene B.
- Needs WebGL at render time.

## Use it for
- Dramatic scene break between old and new product versions.
- Hook-to-content transition in a tech ad.
- Title smash into the main subject.
- Rebrand or 'we changed everything' announcement.

## Avoid when
- Calm, minimal edits.
- Longer clean explanations needing continuous text.

## Pairs with
- SFX: glass crack or impact boom at the hit, debris scatter/whoosh sweeps, shimmering rise as the new card settles.
- Looks: vfx-portal, vfx-liquid-glass, editorial-flash-overlay
