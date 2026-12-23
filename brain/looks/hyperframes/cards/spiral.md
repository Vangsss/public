---
slug: spiral
name: Spiral
category: Blocks / -
kind: block
install: npx hyperframes add spiral
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [bold, graphic, hypnotic, high-contrast]
energy: high
pace: medium
tags: [spiral, black-white, hypnotic, graphic, pattern, shader, transition, webgpu]
---
## Look
Hard-edged black and white spiral filling the frame; the arms rotate and drift so the dark blob in the middle swims across the frame. No grey, no colour: pure poster-style contrast.

## How it's built
- Single full-frame <canvas data-shader="Spiral"> from the Shaders library (shaders.com, MIT); no GSAP timeline (data-no-timeline), motion is computed from seek time by the shader.
- Requires WebGPU in the render/preview environment (data-requires-webgpu); installs compositions/lib/shaders.iife.js plus one HTML file.
- No editable variables exposed; to restyle, edit the shader parameters in the HTML or layer a colour grade/blend mode over it.
- Runs only 2 s at 1920x1080: loop or stretch it under longer shots, and check the loop seam before relying on it.

## Use it for
- Hypnosis / psychedelic or optical-illusion segment backdrop
- Transition plate (use as a luma matte for a spiral wipe)
- Dizzying 'brain melt' meme moment on a Shorts edit
- Graphic poster-style title card background

## Avoid when
- Anything calm or corporate; it is visually aggressive
- Text overlays at small size

## Pairs with
- SFX: hypnotic whirring/ascending glissando, rising whoosh, cartoon spin boing; tape rewind for a wipe.
- Looks: stripes, swirl, sun-burst.
