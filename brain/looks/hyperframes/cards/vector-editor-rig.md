---
slug: vector-editor-rig
name: Vector Editor Rig
category: Product Demo / -
kind: component
install: npx hyperframes add vector-editor-rig
duration_s: 4.5
aspect: fits host
tech: [gsap]
mood: [techy, premium, creative, focused]
energy: low
pace: medium
tags: [design-tool, vector, pen-tool, bezier, app-chrome, ui-mock, canvas, figma-like]
---
## Look
A dark blue app window styled like Figma or Illustrator: traffic-light dots, left tool rail, centre canvas, layers and properties panel on the right. A bright cyan-blue pen stroke draws a blob shape with anchor points, bezier handles and a selection frame appearing in sequence, then the frame holds. Navy and slate with a Figma-style #0d99ff accent.

## How it's built
- Part DOM, part canvas (canvas referenced in source) with GSAP sequencing the anchor points and handles; mostly SVG-like vectors.
- Variables: tool ('pen'), pathLabel ('Logo', shown as 'Orbit Mark' in preview).
- Default 4.5 s; theme-driven accents, display/body fonts via CSS variables falling back to Inter.
- 32 KB source; no external assets.

## Use it for
- Motion-graphic for a design tool, logo-design tutorial or branding service.
- Behind-the-scenes 'how we made the logo' segment.
- Intro to a design course or YouTube design channel.
- Product ad where a vector editing mock is needed without screen-recording.

## Avoid when
- You need a faithful look of a specific real app; this is a generic rig.
- Light-mode or vertical-format edits.

## Pairs with
- SFX: soft digital pen scribble/draw swish while the path traces, small tick/click as each anchor is placed, subtle UI whoosh on the selection frame.
- Looks: tracing-beam, vfx-text-cursor, ui-3d-reveal
