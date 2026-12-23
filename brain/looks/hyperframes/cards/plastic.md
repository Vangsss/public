---
slug: plastic
name: Plastic
category: Blocks / -
kind: block
install: npx hyperframes add plastic
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [clean, minimal, soft, tactile]
energy: low
pace: slow
tags: [orb, plastic, white, glossy, studio, shader, minimal, webgpu]
---
## Look
A pure white glossy sphere on black with only faint crinkled reflections in the surface; it reads almost as a flat white disc. Very little visible motion across the 2 s.

## How it's built
- Single full-frame <canvas data-shader="Plastic"> from the Shaders library (shaders.com, MIT); no GSAP timeline (data-no-timeline), motion is computed from seek time by the shader.
- Requires WebGPU in the render/preview environment (data-requires-webgpu); installs compositions/lib/shaders.iife.js plus one HTML file.
- No editable variables exposed; to restyle, edit the shader parameters in the HTML or layer a colour grade/blend mode over it.
- Runs only 2 s at 1920x1080: loop or stretch it under longer shots, and check the loop seam before relying on it. Contrast is extreme (white on black); it can look like a flat circle at small sizes.

## Use it for
- Moon or sun stand-in for a minimal title card
- Product-style orb for a clean brand reveal
- Mask-like shape for wipes or text knock-outs when blended
- Neutral visual for dark minimal explainers

## Avoid when
- When you want visible motion or colour
- Low-contrast edits

## Pairs with
- SFX: soft low hum, clean click or pop when it appears, subtle breath-like swell.
- Looks: chrome-orb, holographic, liquid-metal.
