---
slug: holographic
name: Holographic
category: Blocks / -
kind: block
install: npx hyperframes add holographic
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [iridescent, glossy, playful, futuristic]
energy: low
pace: slow
tags: [orb, holographic, iridescent, foil, rainbow, pastel, shader, webgpu]
---
## Look
Centred sphere on black with a pastel iridescent foil surface: pink, lilac, aqua, yellow and lime ribbons curling over a bright white highlight. The sheen shifts slowly with almost no outline movement.

## How it's built
- Single full-frame <canvas data-shader="Holographic"> from the Shaders library (shaders.com, MIT); no GSAP timeline (data-no-timeline), motion is computed from seek time by the shader.
- Requires WebGPU in the render/preview environment (data-requires-webgpu); installs compositions/lib/shaders.iife.js plus one HTML file.
- No editable variables exposed; to restyle, edit the shader parameters in the HTML or layer a colour grade/blend mode over it.
- Runs only 2 s at 1920x1080: loop or stretch it under longer shots, and check the loop seam before relying on it.

## Use it for
- Y2K / vaporwave title backdrop behind creator branding
- Beauty, fashion or sticker-pack intro orb
- Music-release visual loop
- Color-pop accent behind a product name

## Avoid when
- Corporate or muted palettes
- When you need pure black-and-white restraint

## Pairs with
- SFX: glittery shimmer chimes, soft synth pad, light sparkle one-shots when the sheen sweeps across.
- Looks: plastic, obsidian, thin-film, prism.
