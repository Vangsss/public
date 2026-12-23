---
slug: text-shimmer
name: Text Shimmer
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add text-shimmer
duration_s: 3
aspect: fits host (component; preview shown 16:9)
tech: [gsap]
mood: [premium, clean, sleek, modern, dark]
energy: low
pace: medium
tags: [shimmer, specular, sweep, headline, text, highlight, accent, gloss, reveal]
---
## Look
A compact white heading ('Pure momentum') on a dark rounded card; one specular gradient sweeps through the glyphs, tinting them violet and blue as it passes (clearly visible in frame three), then the text returns to its normal colour. The other frames show plain white text.

## How it's built
- DOM + GSAP, 3 s; a single gradient sweep through the glyph fill, returning to ordinary colour.
- Variables: text ('Effortless'), accent (green / blue / violet), sweep_at (1.2 s).
- Palette #f8fafc / #22c55e / #38bdf8 / #a78bfa.
- Only one pass; no looping.

## Use it for
- Make a hero word shine in a product or SaaS promo.
- Premium emphasis beat on a tagline.
- Final pass on a title before a cut.
- Draw attention to a price or key claim.

## Avoid when
- Bright backgrounds.
- Wanting a continuous loop.

## Pairs with
- SFX: Glassy shimmer or chime sweep at sweep_at; Soft rising whoosh; Light sparkle on exit of the highlight.
- Looks: shimmer-sweep, headline-slam
