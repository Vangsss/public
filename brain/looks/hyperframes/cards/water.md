---
slug: water
name: Water
category: Blocks / -
kind: block
install: npx hyperframes add water
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [natural, calm, clean, planetary]
energy: low
pace: slow
tags: [orb, water, planet, earth, blue, shader, sphere, webgpu]
---
## Look
A blue-water sphere on black, shaded like a small ocean planet: deep blue at the top, pale streaks of foam and cloud near the lower middle. It turns very slowly.

## How it's built
- Single full-frame <canvas data-shader="Water"> from the Shaders library (shaders.com, MIT); no GSAP timeline (data-no-timeline), motion is computed from seek time by the shader.
- Requires WebGPU in the render/preview environment (data-requires-webgpu); installs compositions/lib/shaders.iife.js plus one HTML file.
- No editable variables exposed; to restyle, edit the shader parameters in the HTML or layer a colour grade/blend mode over it.
- Runs only 2 s at 1920x1080: loop or stretch it under longer shots, and check the loop seam before relying on it.

## Use it for
- Earth / ocean / climate segment plate
- Hero orb for water, hydration or eco brand videos
- Abstract planet B-roll for a space intro
- Transition accent into an environmental topic

## Avoid when
- Dry, technical or industrial subjects
- When you need rippling water surface, not a sphere

## Pairs with
- SFX: ocean wash, gentle water drips, soft bubbling, airy pad; low sub swell.
- Looks: nebula, frost, spiral-galaxy.
