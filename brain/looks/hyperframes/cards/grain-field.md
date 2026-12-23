---
slug: grain-field
name: Grain Field
category: Surfaces / Texture
kind: component
install: npx hyperframes add grain-field
duration_s: 4.0
aspect: fits host
tech: [gsap]
mood: [calm, techy, soft, ambient]
energy: low
pace: slow
tags: [dots, grain, particles, ambient-loop, background, violet, gradient, texture]
---
## Look
A regular grid of small lilac dots sits over a deep indigo-to-dark gradient, drifting subtly in an exact ambient loop. In the sampled sheet the dots fill only the top portion of a tall frame and the rest is plain near-black, suggesting the component is sized by the host and in the preview occupied only part of the canvas. Violet and navy, no text.

## How it's built
- DOM + GSAP; dot field and luminance gradient with exact loop closure (seek-safe); 4 s default.
- Variables: density ('fine'), accent ('green' default; preview looks violet).
- No fonts or assets; component takes size from the host.
- Gotcha: set the container size or it may only fill part of the frame.

## Use it for
- Calm dotted backdrop for a title, quote or stat card.
- Ambient loop under a podcast or voiceover.
- Tech/AI section background with a subtle texture.
- Texture behind a UI mock for depth.

## Avoid when
- Content that needs full-bleed energetic imagery.
- When you need a different accent colour without testing.

## Pairs with
- SFX: quiet ambient pad; maybe a faint high shimmer on loop.
- Looks: soft-blob-touch, halftone-field, grain-overlay
