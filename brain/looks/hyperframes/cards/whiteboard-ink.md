---
slug: whiteboard-ink
name: Whiteboard Ink
category: Motion Scenes / -
kind: component
install: npx hyperframes add whiteboard-ink
duration_s: 5
aspect: fits host
tech: [gsap]
mood: [friendly, explainer, handmade]
energy: low
pace: slow
tags: [whiteboard, sketch, pen, draw-on, strokes, explainer, rocket, doodle]
---
## Look
A cream board on a dark stage gets a rocket drawn one measured stroke at a time in black line, a pen nib following each tip; a purple window circle uses the accent, and a caption "Sketch the launch" appears at the end. The finished sketch holds.

## How it's built
- GSAP stroke-by-stroke SVG with a pen nib following the active tip.
- Variables: `sketch` (bulb/flow/rocket), `caption`, `pen` (show), `accent`, `exit`; or pass custom multi-stroke SVG paths via the strokes slot (data-ink=accent for the accent colour).
- 5 s.

## Use it for
- Hand-drawn concept sketch in an explainer.
- Idea-to-launch metaphor in a startup pitch.
- Whiteboard-style intro for a tutorial.
- Doodle accent behind a voice-over.

## Avoid when
- Detailed diagrams; strokes are simple.

## Pairs with
- SFX: Pen on whiteboard scratch per stroke, soft marker tap at the end.
- Looks: svg-stroke-trace, marker-checklist-card
