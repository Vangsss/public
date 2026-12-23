---
slug: fractal-noise
name: Fractal Noise
category: Surfaces / Texture
kind: block
install: npx hyperframes add fractal-noise
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [calm, neutral, soft, minimal]
energy: low
pace: slow
tags: [noise, clouds, fractal, texture, shader, grey, background, webgpu]
---
## Look
A full-frame field of soft grey fractal noise that drifts slowly like blurred clouds, light grey with slightly lighter and darker patches. No colour, no hard edges, no text. Motion is slow and gentle, with the pattern shifting a few pixels over the 2 s clip.

## How it's built
- WebGPU shader on canvas from the shaders.com library (MIT); 2 s at 1920x1080.
- No variables; edit noise scale, speed and contrast in the 2.5 KB source.
- Needs WebGPU; loop for longer.
- Best used as a texture or mask layer (multiply, overlay) rather than a hero.

## Use it for
- Cloud-like soft background under type.
- Texture layer for overlay/multiply on flat graphics.
- Mask source for luma transitions or displacement.
- Neutral plate for a clean, calm intro.

## Avoid when
- Needing visible subject interest; it is deliberately bland.
- Colour-driven branding unless tinted.

## Pairs with
- SFX: quiet wind/air bed or soft pad; no spot effects needed.
- Looks: gabor-noise, worley-noise, plasma
