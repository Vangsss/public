---
slug: worley-noise
name: Worley Noise
category: Surfaces / Texture
kind: block
install: npx hyperframes add worley-noise
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [abstract, soft, organic, minimal]
energy: low
pace: slow
tags: [worley, cells, bubbles, texture, shader, grey, voronoi, webgpu]
---
## Look
A black frame filled with packed round glowing cells in soft grey gradients, each bright at its centre and dark at its edges like bubbles or cell blobs. The cells drift very slowly over the 2 s clip. Monochrome, no text.

## How it's built
- WebGPU shader on canvas from the shaders.com library (MIT); 2 s at 1920x1080.
- No variables; edit cell scale and drift speed in the 2.5 KB source.
- Needs WebGPU; loop for longer.
- Use as a displacement/height map or screen-blend layer.

## Use it for
- Bubble/cell texture for science, biology or abstract titles.
- Mask source for stylised transitions.
- Soft monochrome background under text.
- Texture for UI glass or frosted looks.

## Avoid when
- Colourful, high-energy visuals unless tinted.
- Long hold shots without looping.

## Pairs with
- SFX: bubbly soft pops, gentle underwater ambience, subtle low pad.
- Looks: fractal-noise, gabor-noise, marble
