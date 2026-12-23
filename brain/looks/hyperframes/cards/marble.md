---
slug: marble
name: Marble
category: Surfaces / Texture
kind: block
install: npx hyperframes add marble
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [elegant, graphic, calm, organic]
energy: low
pace: slow
tags: [marble, veins, texture, shader, black-and-white, background, webgpu, pattern]
---
## Look
A full-frame marbled pattern: deep indigo-black veins wind through white in large smooth shapes with sharp-but-soft edges, shifting very slowly. Only two tones (white and dark purple-black); motion is a gentle morph across the 2 s clip. No text.

## How it's built
- WebGPU shader on canvas from the shaders.com library (MIT); 2 s at 1920x1080.
- No variables; edit the colour pair, scale and speed in the 2.5 KB source.
- Needs WebGPU; loop for longer.
- Works well as a luma mask or texture layer.

## Use it for
- Luxury or fashion title backdrops.
- Marble-effect texture for product cards.
- Luma-matte source for text knock-outs.
- Elegant lower-energy background for quotes.

## Avoid when
- Warm, playful palettes unless recoloured.
- Content needing a bright, clean ground.

## Pairs with
- SFX: soft airy pad or gentle piano-like drone; subtle wooshes if used as a transition.
- Looks: texture-mask-text, ink-bleed-reveal, fractal-noise
