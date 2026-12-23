---
slug: separator
name: Separator
category: Motion & effects / Motion Primitives
kind: component
install: npx hyperframes add separator
duration_s: n/a
aspect: fits host
tech: []
mood: [minimal, architectural, quiet]
energy: low
pace: slow
tags: [divider, line, hairline, rule, separator, progress, structure, minimal]
---
## Look
A near-black frame with a barely visible one-pixel horizontal line in the centre and a tiny mono label "Separator" bottom left. The line draws out from its midpoint on a seek-safe progress reveal. Extremely subtle.

## How it's built
- DOM/CSS hairline with a scale/clip progress reveal; horizontal and vertical variants.
- Variables: `orientation` (horizontal), `thickness` (hairline), `tone` (neutral).
- No assets or fonts.
- No fixed duration.

## Use it for
- Line under a title or between sections in a text-driven card.
- Progress/timeline rule in a data video.
- Subtle structural detail in a lower third or credits.
- Column divider in a comparison layout.

## Avoid when
- Standalone moments; it is a supporting detail.

## Pairs with
- SFX: Barely-there soft air swish, or none.
- Looks: outline-draw, trust-strip
