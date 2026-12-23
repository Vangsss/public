---
slug: blob
name: Blob
category: Blocks / -
kind: block
install: npx hyperframes add blob
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [warm, soft, friendly, abstract]
energy: low
pace: slow
tags: [background, blob, gradient, shader, coral, pink, warm, webgpu]
---
## Look
A single out-of-focus coral-to-hot-pink blob with an amber highlight at upper right, on pure black. The edge wobbles slowly and a dim warm halo creeps out to the left; very gentle morph, no sharp edges.

## How it's built
- Single full-frame <canvas data-shader="Blob"> from the Shaders library (shaders.com, MIT); no GSAP timeline (data-no-timeline), motion is computed from seek time by the shader.
- Requires WebGPU in the render/preview environment (data-requires-webgpu); installs compositions/lib/shaders.iife.js plus one HTML file.
- No editable variables exposed; to restyle, edit the shader parameters in the HTML or layer a colour grade/blend mode over it.
- Runs only 2 s at 1920x1080: loop or stretch it under longer shots, and check the loop seam before relying on it.

## Use it for
- Soft hero visual behind a headline in a lifestyle or wellness video
- Animated accent for a podcast intro or music single cover loop
- Branded-colour backdrop for an announcement card
- Between-chapter ambient beat in a story-driven edit

## Avoid when
- Cold, techy or corporate palettes
- When you need legible fine texture; it is deliberately blurry

## Pairs with
- SFX: warm low pad, soft bubble/blob squelch one-shots at any shape change, gentle breathing swell; keep it subtle.
- Looks: mesh-gradient, swirl, flowing-gradient for similar warm palettes.
