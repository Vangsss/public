---
slug: spring-stack-shuffle
name: Spring Stack Shuffle
category: Product Demo / -
kind: component
install: npx hyperframes add spring-stack-shuffle
duration_s: 4.0
aspect: fits host
tech: [gsap]
mood: [premium, techy, playful, minimal]
energy: medium
pace: medium
tags: [cards, stack, shuffle, spring, physics, slots, product-demo, features]
---
## Look
A stack of three to five dark rounded cards with faint skeleton text lines sits in the center of a near-black frame. On each cue the back card throws over the top and lands in front with a thin lavender outline while the others compress and resettle; cues that land mid-flight redirect cards with preserved velocity. Muted charcoal and slate, one pale accent border.

## How it's built
- DOM + GSAP with velocity-preserving spring redirects (a later cue retargets moving cards rather than restarting).
- Cards are slots with token skeleton defaults (numbered 01..N).
- Variables: cards (4), cues ('0.9, 1.7, 1.95'), accent (green), exit (none).
- Default 4 s; no assets.

## Use it for
- Cycling through feature cards or pricing tiers in a SaaS ad.
- Showing multiple documents/notes/tickets being sorted.
- Testimonial or quote stack in a brand video.
- Listicle beats (tip 1, 2, 3) in a short explainer.

## Avoid when
- Cards must be readable; defaults are low contrast skeletons so fill slots with real content.
- You need fully bright, colourful style.

## Pairs with
- SFX: card whoosh on each throw, soft paper-slap/thud on landing, quieter shuffle-rustle on compress.
- Looks: screen-flow-carousel, sticky-mock-swap, notification-cascade
