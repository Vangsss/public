---
slug: ascii-render-pass
name: ASCII Render Pass
category: Data & charts / Data
kind: component
install: npx hyperframes add ascii-render-pass
duration_s: 4.0
aspect: fits host
tech: [canvas, gsap]
mood: [techy, retro, experimental, graphic]
energy: medium
pace: medium
tags: [ascii, text-art, canvas, glitch, texture, pixelate, resolution, retro]
---
## Look
A pale card framed by a thick border of blue '@' and '%' glyphs fills the frame. In the first frames the glyphs are huge and coarse, a dotted grid inside; the pitch then steps finer until the image resolves into a dense halftone-like dot field with the word 'SHIP IT' legible in the centre. Pale blue ink on near-white, with green/blue/violet accents available.

## How it's built
- Canvas + GSAP; the slotted scene is rasterised once at mount via an SVG foreignObject snapshot, its luminance grid sampled and drawn as glyphs - the DOM source never displays.
- Variables: charset ' .:-=+*#%@', grid med, resolve_at 1.4s, accent green, exit none.
- Resolution steps coarse to fine on a stepped pitch ladder, then holds legible-fine.
- Slot content must be self-contained (inline styles) to rasterise; 4.0s envelope.

## Use it for
- Hacker/terminal-style transition into a title or product shot
- Tech explainer intro where something 'renders' into focus
- AI/ML-themed videos (image resolving from text)
- Glitch/retro texture on a reveal

## Avoid when
- Content with small text or fine detail - ASCII hides it until the final frames
- Premium/elegant brand videos

## Pairs with
- SFX: digital static/glitch riser as it resolves, soft computer blips on each resolution step, a clean 'lock' ping when fine.
- Looks: ordered-dither-pass, ascii-trail-reveal, halftone-dissolve
