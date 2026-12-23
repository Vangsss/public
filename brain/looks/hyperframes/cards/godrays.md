---
slug: godrays
name: Godrays
category: Blocks / -
kind: block
install: npx hyperframes add godrays
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [atmospheric, cinematic, deep, moody]
energy: low
pace: slow
tags: [background, godrays, light-rays, blue, shader, volumetric, ambient, webgpu]
---
## Look
Deep navy field with thin, bright cornflower-blue rays fanning down from the top-left corner and breaking into soft blotches to the right. Slow drift of the rays; it looks like light through water or smoke.

## How it's built
- Single full-frame <canvas data-shader="Godrays"> from the Shaders library (shaders.com, MIT); no GSAP timeline (data-no-timeline), motion is computed from seek time by the shader.
- Requires WebGPU in the render/preview environment (data-requires-webgpu); installs compositions/lib/shaders.iife.js plus one HTML file.
- No editable variables exposed; to restyle, edit the shader parameters in the HTML or layer a colour grade/blend mode over it.
- Runs only 2 s at 1920x1080: loop or stretch it under longer shots, and check the loop seam before relying on it.

## Use it for
- Underwater, space or cathedral-style backdrop for a documentary title
- Moody background for interview quotes or chapter titles
- Atmospheric bed under a talking-head intro
- Backdrop for an AI/cloud tech explainer with white text

## Avoid when
- Bright or colourful brand videos
- When the light direction must come from another corner (not configurable)

## Pairs with
- SFX: deep sub rumble or reverb pad, slow low-pass swell, distant shimmer; no percussive hits.
- Looks: aurora, nebula, light-edge.
