---
slug: aurora-drift
name: Aurora Drift
category: Motion Scenes / -
kind: component
install: npx hyperframes add aurora-drift
duration_s: 4
aspect: fits host
tech: [gsap]
mood: [ambient, dreamy, premium]
energy: low
pace: slow
tags: [background, aurora, gradient, ambient, loop, blobs, glow, atmosphere]
---
## Look
Three soft violet and indigo colour fields drift slowly inside a rounded dark panel on a near-black base with a faint vignette. Nothing else is on screen; the drift is smooth and seamless. Shown here as a muted purple, but accent is configurable (green, sky blue, violet).

## How it's built
- DOM gradient blobs with blur, moved by GSAP in an exact ambient loop (start state equals end state).
- Variables: `accent` (green), `mood` (deep).
- No fonts or assets; put titles on top.
- 4 s loop; extend by looping the host clip.

## Use it for
- Background for a title or quote on a calm brand video.
- Podcast or audio-visualizer backdrop.
- Lower-energy scene behind captions.
- Under an end card.

## Avoid when
- Fast, beat-driven edits.

## Pairs with
- SFX: Warm pad or ambient drone; no discrete hits.
- Looks: beat-pulse-background, dynamic-grid
