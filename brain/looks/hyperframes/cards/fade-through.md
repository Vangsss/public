---
slug: fade-through
name: Fade Through
category: Motion & effects / Effects
kind: component
install: npx hyperframes add fade-through
duration_s: n/a
aspect: fits host
tech: []
mood: [calm, clean, gentle, editorial]
energy: low
pace: slow
tags: [fade, dissolve, transition, wash, light-dark, crossfade, theme-switch, scene-change]
---
## Look
A white-on-light 'Your workspace, beautifully lit.' card with a LIGHT MODE tag and an Appearance toggle (Light), on an off-white page. The page fades through a bright wash, and the incoming scene is a dark '#1f1f1f' card 'Easy on the eyes, night or day.' with DARK MODE tag and a Dark toggle. Two near-neutral palettes with soft white/black wash between.

## How it's built
- Plain HTML/CSS with GSAP timeline; put class hf-fade-through-out on the outgoing layer and hf-fade-through-in on the incoming layer, plus an optional wash overlay.
- Variables: wash paper|white|ink|accent (accent rides --accent), strength 0.1-1 (peak coverage), shape flat (and variants).
- The wash is the only thing the primitive paints, so the scenes are fully yours.
- Duration n/a; about 3s in preview.

## Use it for
- Gentle transition between two sections in a calm explainer
- Light-to-dark theme or mode switch in a product video
- Soft scene-change after a story beat
- Quiet bridge between paragraphs/cards

## Avoid when
- High-energy edits - it is slow and soft
- Hard-cut style videos

## Pairs with
- SFX: soft airy whoosh or reverse-swell through the wash, low pad crossfade, a small tonal 'switch' blip on the new scene.
- Looks: cut-the-curve, iris-reveal, directional-wipe
