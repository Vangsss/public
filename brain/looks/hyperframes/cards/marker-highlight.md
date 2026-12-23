---
slug: marker-highlight
name: Marker Highlight
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add marker-highlight
duration_s: 3.5
aspect: fits host (component; preview shown 16:9)
tech: [gsap]
mood: [human, clean, dark, editorial, confident]
energy: medium
pace: medium
tags: [marker, circle, underline, scribble, highlight, emphasis, hand-drawn, text, annotate]
---
## Look
White Inter text on near-black ('Zero render surprises'); after a settle, a hand-drawn violet marker stroke draws around the key word. In the sheet the word 'Zero' gets a loose circle that is drawn in over the third frame and then holds.

## How it's built
- DOM + SVG stroke draw via GSAP, 3.5 s.
- Variables: text ('Ship it with confidence'), emphasis_word ('confidence'), style (highlight / circle / underline / scribble), draw_at (0.9 s), accent (green / blue / violet), exit (none / fade / up).
- Palette #0b0c0e / #f8fafc / #71f5a7 / #61a8ff / #c5a3ff.
- Match draw_at to the spoken emphasis.

## Use it for
- Circle the key word in a statement or quote card.
- Underline the stat or term in an explainer.
- Sync to the host saying a key word and drawing attention to it.
- Highlight a product name in a tutorial or review.

## Avoid when
- Light backgrounds unless recoloured.
- Multiple emphasised words on one line; use vox-annotate for a labelled callout.

## Pairs with
- SFX: Marker scribble sound as the stroke draws; Soft tick or pop when the circle closes; Quiet whoosh under the draw.
- Looks: vox-annotate, inline-highlight
