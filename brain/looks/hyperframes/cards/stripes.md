---
slug: stripes
name: Stripes
category: Blocks / -
kind: block
install: npx hyperframes add stripes
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [bold, graphic, retro, high-contrast]
energy: high
pace: medium
tags: [stripes, diagonal, black-white, pattern, transition, shader, graphic, webgpu]
---
## Look
Full-frame black and white diagonal stripes at about 45 degrees, equal widths, sliding steadily up and to the right. Pure poster-style contrast with crisp edges.

## How it's built
- Single full-frame <canvas data-shader="Stripes"> from the Shaders library (shaders.com, MIT); no GSAP timeline (data-no-timeline), motion is computed from seek time by the shader.
- Requires WebGPU in the render/preview environment (data-requires-webgpu); installs compositions/lib/shaders.iife.js plus one HTML file.
- No editable variables exposed; to restyle, edit the shader parameters in the HTML or layer a colour grade/blend mode over it.
- Runs only 2 s at 1920x1080: loop or stretch it under longer shots, and check the loop seam before relying on it.

## Use it for
- Sports, streetwear or hazard-tape style title background
- Graphic wipe or luma matte for transitions
- Retro / op-art texture behind big bold type
- Backdrop for a glitchy or high-energy intro on Shorts

## Avoid when
- Calm or premium looks
- Small text overlays; the stripes vibrate against it

## Pairs with
- SFX: rhythmic ratchet/whoosh, tape-slide swish, punchy hit when text lands; electronic percussion fits.
- Looks: spiral, sun-burst, voronoi.
