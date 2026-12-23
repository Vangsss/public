---
slug: frost
name: Frost
category: Blocks / -
kind: block
install: npx hyperframes add frost
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [icy, cold, minimal, techy]
energy: low
pace: slow
tags: [orb, frost, ice, blue, shader, background, sphere, webgpu]
---
## Look
A matte deep-blue sphere with a pale lavender highlight at top and a thin frosted white rim, centred on black. Over the 2 s the frost crystallises slowly at the edge; motion is tiny and mostly shimmer.

## How it's built
- Single full-frame <canvas data-shader="Frost"> from the Shaders library (shaders.com, MIT); no GSAP timeline (data-no-timeline), motion is computed from seek time by the shader.
- Requires WebGPU in the render/preview environment (data-requires-webgpu); installs compositions/lib/shaders.iife.js plus one HTML file.
- No editable variables exposed; to restyle, edit the shader parameters in the HTML or layer a colour grade/blend mode over it.
- Runs only 2 s at 1920x1080: loop or stretch it under longer shots, and check the loop seam before relying on it.

## Use it for
- Centre visual for a cold-weather, skincare or cooling-tech product teaser
- Backdrop for a 'freeze' / cold-start / cybersecurity title
- Loopable orb behind a lower-third or stat on a tech channel
- Before-reveal moment where a hard logo follows (pair with frost-sequence-camera-orbit)

## Avoid when
- Warm brand palettes
- When you need strong visible change within the 2 s

## Pairs with
- SFX: cold wind hiss, glassy ice-crackle texture, low sub-drone; a subtle crystal shimmer on edge growth.
- Looks: frost-sequence-camera-orbit, obsidian, hologram.
