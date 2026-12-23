---
slug: gabor-noise
name: Gabor Noise
category: Surfaces / Texture
kind: block
install: npx hyperframes add gabor-noise
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [abstract, graphic, tactile, calm]
energy: low
pace: slow
tags: [noise, gabor, texture, fingerprint, shader, grey, pattern, webgpu]
---
## Look
A full-frame monochrome pattern of black and white diagonal streaks like a fingerprint or fabric weave, with soft blurred edges. The streaks drift and morph slowly over the 2 s clip; high contrast between near-black and white. No colour or text.

## How it's built
- WebGPU shader on canvas from the shaders.com library (MIT); 2 s at 1920x1080.
- No variables; edit frequency, orientation and speed in the 2.5 KB source.
- Needs WebGPU; loop for longer.
- Best used as a texture or displacement map.

## Use it for
- Texture backdrop for edgy or industrial titles.
- Source for masks and displacement in transitions.
- Abstract B-roll behind lyrics or credits.
- Fingerprint/identity theme in tech or crime stories.

## Avoid when
- Subtle, calm backgrounds; it is busy and high contrast.
- Overlaying small readable text.

## Pairs with
- SFX: slow scratchy texture hiss, low drone, quiet rubbing/friction ambience.
- Looks: fractal-noise, marble, worley-noise
