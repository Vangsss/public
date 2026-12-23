---
slug: swirl
name: Swirl
category: Blocks / -
kind: block
install: npx hyperframes add swirl
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [warm, fluid, energetic, abstract]
energy: medium
pace: slow
tags: [background, swirl, gradient, orange, blue, fluid, shader, webgpu]
---
## Look
Large soft areas of burnt-orange and cobalt-blue blend through a muted violet, filling the frame; the blue moves from the top-right across to the bottom, pushing the orange as it flows. Very smooth, no sharp edges.

## How it's built
- Single full-frame <canvas data-shader="Swirl"> from the Shaders library (shaders.com, MIT); no GSAP timeline (data-no-timeline), motion is computed from seek time by the shader.
- Requires WebGPU in the render/preview environment (data-requires-webgpu); installs compositions/lib/shaders.iife.js plus one HTML file.
- No editable variables exposed; to restyle, edit the shader parameters in the HTML or layer a colour grade/blend mode over it.
- Runs only 2 s at 1920x1080: loop or stretch it under longer shots, and check the loop seam before relying on it.

## Use it for
- Complementary-colour backdrop for sports or action titles
- Fluid transition plate between sections
- Background for a bold lower-third or quote card
- Music-video or live-stream starting-soon scene

## Avoid when
- Quiet minimal brands
- Skin-tone-critical footage overlays

## Pairs with
- SFX: slow whoosh/swoosh, liquid glide, soft pad swell; one-shot flutters on big colour shifts.
- Looks: flowing-gradient, mesh-gradient, blob.
