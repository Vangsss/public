---
slug: obsidian
name: Obsidian
category: Blocks / -
kind: block
install: npx hyperframes add obsidian
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [moody, premium, iridescent, dark]
energy: low
pace: slow
tags: [orb, obsidian, dark-glass, iridescent, pink, cyan, shader, webgpu]
---
## Look
A glassy sphere with a deep dark inner core and a thick iridescent rim in magenta, blue and mint-white; faint soft bubbles are visible in the dark centre. It slowly turns, shifting the rim colour.

## How it's built
- Single full-frame <canvas data-shader="Obsidian"> from the Shaders library (shaders.com, MIT); no GSAP timeline (data-no-timeline), motion is computed from seek time by the shader.
- Requires WebGPU in the render/preview environment (data-requires-webgpu); installs compositions/lib/shaders.iife.js plus one HTML file.
- No editable variables exposed; to restyle, edit the shader parameters in the HTML or layer a colour grade/blend mode over it.
- Runs only 2 s at 1920x1080: loop or stretch it under longer shots, and check the loop seam before relying on it.

## Use it for
- Premium dark-mode hero visual for an app or crypto launch
- Backdrop for a spoken statement on a tech channel
- Abstract logo plate where the logo sits in the dark centre
- Music-release or podcast loop

## Avoid when
- Light, airy or playful brand worlds
- Tasks that need legible small text over the rim

## Pairs with
- SFX: deep sub-bass, glassy ring-outs, soft sparkly shimmer when the rim colour shifts.
- Looks: liquid-metal, holographic, light-edge.
