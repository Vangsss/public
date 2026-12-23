---
slug: ink-bleed-reveal
name: Ink Bleed Reveal
category: Surfaces / Texture
kind: component
install: npx hyperframes add ink-bleed-reveal
duration_s: 4.0
aspect: fits host
tech: [canvas, gsap]
mood: [organic, editorial, calm, crafted]
energy: medium
pace: medium
tags: [ink, bleed, gooey, paper, reveal, logo-reveal, canvas, blue]
---
## Look
On warm grey paper, a single deep-blue ink drop appears, grows into a multi-lobed blob that merges and swells through the centre, then contracts as a crisp 'INK' wordmark with a tiny mono sub-label ('BLEED REVEAL') resolves in the same colour. Static seeded paper grain sits over the result. Paper grey, ink blue, calm and tactile.

## How it's built
- Canvas 2D with a gooey blur-plus-threshold SVG filter and GSAP; 4 s default.
- Variables: blobs (5), accent (green; preview shows blue), exit (none).
- The mark is a slot; supply your own logo/text via the template slot.
- Deterministic seeded grain, safe to seek.

## Use it for
- Logo or wordmark reveal with an organic, hand-made feel.
- Title card in an art, ink or design channel.
- Transition into a brand card in a lifestyle video.
- Podcast/series intro stinger.

## Avoid when
- High-energy tech content.
- Brands that need a crisp, clinical logo animation.

## Pairs with
- SFX: liquid blob/drip sounds, soft wet swell as the ink spreads, gentle paper rustle, small pop or pen-tap when the logo resolves.
- Looks: goo, texture-mask-text, marble
