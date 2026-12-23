---
slug: stitched-text-draw
name: Stitched Text Draw
category: Motion Scenes / -
kind: component
install: npx hyperframes add stitched-text-draw
duration_s: 4
aspect: fits host
tech: [gsap]
mood: [crafty, handmade, quirky]
energy: low
pace: slow
tags: [stitch, thread, embroidery, text-draw, dashed, handmade, needle, letters]
---
## Look
On a pale blue-grey page dark dashed letters "SEWN 24" are drawn left to right by a black needle dot that leads each stroke, with irregular stitch dashes and a thread tail per letter. The finished text holds.

## How it's built
- GSAP SVG: attribute-driven stroke-dashoffset with stitch-tuned dash patterns, seeded angle jitter, needle-hole dots.
- Variables: `text` (STITCH), `stitch` (fine), `accent`, `exit`.
- Uses a single-stroke display alphabet built into the component; limited glyph set.
- 4 s.

## Use it for
- Craft/fashion channel titles.
- Handmade or DIY brand intro.
- Quirky chapter title in a vlog.
- "Sewn together" metaphor in an explainer.

## Avoid when
- Fast tech or finance edits.

## Pairs with
- SFX: Needle pull and thread whip foley, tiny stitch ticks.
- Looks: whiteboard-ink, svg-line-draw-loader
