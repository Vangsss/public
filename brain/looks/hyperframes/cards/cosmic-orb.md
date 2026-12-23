---
slug: cosmic-orb
name: Cosmic Orb
category: Showcases / -
kind: block
install: npx hyperframes add cosmic-orb
duration_s: 10.0
aspect: 16:9 1920x1080
tech: [canvas, gsap, webgl]
mood: [dreamy, cosmic, premium, calm]
energy: low
pace: slow
tags: [orb, planet, nebula, webgl, shader, iridescent, stars, background]
---
## Look
A slowly spinning glass sphere on a near-black deep-navy frame. Inside, purple nebula bands drift into teal-grey haze with tiny white star specks, while a thin refractive rim with chromatic fringing and two soft highlights makes it read as a soap bubble. Motion is subtle: only rotation and twinkle. Violet, teal, black.

## How it's built
- WebGL shader on canvas with GSAP driving uniforms; 10 s at 1920x1080.
- Variables: hue (268), accent (196), spin (0.035), stars (1), glow (1), size (0.86).
- Needs WebGL support during render; no external assets or fonts.
- Black background baked in, so it composites best via screen blend or as a full-frame backdrop.

## Use it for
- Ambient backdrop for a space, AI or music-visual intro.
- Title background for a sci-fi or astronomy video.
- Looping lower-energy visual behind a podcast or voiceover.
- Logo reveal plate for a tech brand with violet branding.

## Avoid when
- Content that needs sharp or busy detail.
- Light-themed palettes.

## Pairs with
- SFX: airy sub drone/pad, faint star twinkle chimes, soft shimmer swell as the glow breathes.
- Looks: soft-blob-touch, vfx-liquid-background, grain-field
