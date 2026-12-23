---
slug: match-cut
name: Match Cut
category: Motion & effects / Effects
kind: component
install: npx hyperframes add match-cut
duration_s: 4.0
aspect: fits host
tech: [gsap]
mood: [slick, modern, smooth, dark]
energy: medium
pace: fast
tags: [match-cut, circle, scene-swap, transition, button-to-result, connect, launch, check]
---
## Look
A dark navy card with a lavender-violet circle button labelled 'Launch' at centre. The circle accelerates into a hard single-frame swap; the new scene has the identical circle but now with a black check mark and the words 'MATCH COMPLETE / Complete' below. The circle then shrinks slightly into a resting pose. Violet on navy-black with soft radial glow.

## How it's built
- DOM + GSAP; scene A drives a circle into known centre-frame geometry, a hard single-frame swap reveals scene B with a different circle in the exact same geometry, and B begins shrinking immediately so the cut lands while moving.
- Variables: accent green|blue|violet (sheet shows violet), label_a 'Start' (button), label_b 'Done' (result label).
- Envelope: IN 2.35s (scene A enters and accelerates, scene B decelerates and content reveals), elastic HOLD where the circle drifts subtly; never uses timeScale; 4.0s default.
- Great for press-the-button then result transitions.

## Use it for
- Button press to result bridge in a product demo ('Launch' to 'Complete')
- Shape-match transitions between scenes in motion graphics
- Connecting two concepts through the same circle
- Loading to success transitions

## Avoid when
- Scenes that don't share a clear shape/geometry
- Slow, deliberate pieces

## Pairs with
- SFX: whoosh into the cut, sharp snap/hit on the swap frame, soft success chime as the check appears, subtle shimmer under the settle.
- Looks: cut-the-curve, press-ripple, morph-swap
