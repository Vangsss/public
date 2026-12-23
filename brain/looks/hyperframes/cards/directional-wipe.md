---
slug: directional-wipe
name: Directional Wipe
category: Motion & effects / Effects
kind: component
install: npx hyperframes add directional-wipe
duration_s: n/a
aspect: fits host
tech: []
mood: [clean, simple, neutral, corporate]
energy: medium
pace: medium
tags: [wipe, push, transition, scene-change, panel, slate, ring, placeholder]
---
## Look
A dark slate rounded card labelled 'Before' sits on off-white. A lighter grey panel slides across horizontally over it with slight motion streaks (vertical bands near the leading edge) and the text 'Directional Wipe' appears with a soft smear while a darker edge band trails at the right. It ends as a grey panel with the title and a darker strip. Monochrome slate; an accent ring marks the incoming panel.

## How it's built
- Plain HTML/CSS with a paused GSAP timeline recipe (no tech tags); both panels are monochrome placeholders.
- Variables: palette slate|teal|ember (colour of the ring marking the incoming panel), corner square|rounded|soft.
- Script reads variables, falls back to defaults, writes CSS custom properties; the timeline itself is unchanged.
- Duration n/a (host-defined); about 3s in preview.

## Use it for
- Scene-to-scene push between two cards or slides
- Simple chapter transition in a corporate explainer
- Swapping UI panels in a screen-demo recreation
- Neutral wipe when other transitions feel too flashy

## Avoid when
- Cinematic or stylised edits - it is plain
- Photographic footage (needs slots; placeholders only)

## Pairs with
- SFX: clean swish/whoosh matched to the wipe direction, soft tick at the end, optional click when the ring appears.
- Looks: cut-the-curve, fade-through, grid-pixelate-wipe
