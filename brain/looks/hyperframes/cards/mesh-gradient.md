---
slug: mesh-gradient
name: Mesh Gradient
category: Blocks / -
kind: block
install: npx hyperframes add mesh-gradient
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [warm, soft, modern, smooth]
energy: low
pace: slow
tags: [background, mesh-gradient, coral, violet, orange, shader, soft, webgpu]
---
## Look
Full-frame blurred gradient: coral-pink at left, bright orange blob in the lower middle, purple to deep violet at the right, and a dark plum wedge at bottom right. Soft, smooth and slow-moving.

## How it's built
- Single full-frame <canvas data-shader="MeshGradient"> from the Shaders library (shaders.com, MIT); no GSAP timeline (data-no-timeline), motion is computed from seek time by the shader.
- Requires WebGPU in the render/preview environment (data-requires-webgpu); installs compositions/lib/shaders.iife.js plus one HTML file.
- No editable variables exposed; to restyle, edit the shader parameters in the HTML or layer a colour grade/blend mode over it.
- Runs only 2 s at 1920x1080: loop or stretch it under longer shots, and check the loop seam before relying on it.

## Use it for
- Background for title cards, quotes and lower-thirds
- Warm brand backdrop for a podcast or interview video
- Under-text plate for a sponsor segment
- Transition bed between chapters

## Avoid when
- Footage overlays where you need clean neutral
- Very small text over the orange area

## Pairs with
- SFX: soft warm pad, light breathing swell, gentle whoosh when text lands; keep SFX minimal.
- Looks: blob, swirl, flowing-gradient.
