---
slug: nebula
name: Nebula
category: Blocks / -
kind: block
install: npx hyperframes add nebula
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [cosmic, soft, dreamy, planetary]
energy: low
pace: slow
tags: [orb, nebula, planet, gas, pink, blue, shader, webgpu]
---
## Look
A small planet-like sphere on black filled with billowing cream, pink, peach and indigo gas, with a bright white hotspot upper right and a dark blue patch below. Clouds roil slowly inside the sphere.

## How it's built
- Single full-frame <canvas data-shader="Nebula"> from the Shaders library (shaders.com, MIT); no GSAP timeline (data-no-timeline), motion is computed from seek time by the shader.
- Requires WebGPU in the render/preview environment (data-requires-webgpu); installs compositions/lib/shaders.iife.js plus one HTML file.
- No editable variables exposed; to restyle, edit the shader parameters in the HTML or layer a colour grade/blend mode over it.
- Runs only 2 s at 1920x1080: loop or stretch it under longer shots, and check the loop seam before relying on it.

## Use it for
- Planet or world visual in space, sci-fi or fantasy explainers
- Abstract hero orb behind a title in a podcast or music release
- Loop for a mental-health or meditation video intro
- Dreamy B-roll in a lo-fi video

## Avoid when
- Hard-edged, flat-design briefs
- When you need a full-frame backdrop, since the sphere is centred and small

## Pairs with
- SFX: ethereal pad, soft cosmic whoosh, shimmering glissando; subtle low rumble underneath.
- Looks: starfield, spiral-galaxy, aurora.
