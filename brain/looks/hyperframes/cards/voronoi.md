---
slug: voronoi
name: Voronoi
category: Blocks / -
kind: block
install: npx hyperframes add voronoi
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [techy, organic, bold, patterned]
energy: medium
pace: medium
tags: [voronoi, cells, pattern, magenta, blue, shader, background, webgpu]
---
## Look
Full-frame cellular Voronoi pattern: soft sky-blue cell centres with magenta edges and dark thin borders between polygonal cells. Cells slowly jitter and drift, like a living tissue or cracked glass.

## How it's built
- Single full-frame <canvas data-shader="Voronoi"> from the Shaders library (shaders.com, MIT); no GSAP timeline (data-no-timeline), motion is computed from seek time by the shader.
- Requires WebGPU in the render/preview environment (data-requires-webgpu); installs compositions/lib/shaders.iife.js plus one HTML file.
- No editable variables exposed; to restyle, edit the shader parameters in the HTML or layer a colour grade/blend mode over it.
- Runs only 2 s at 1920x1080: loop or stretch it under longer shots, and check the loop seam before relying on it.

## Use it for
- Cell, biology or network-themed explainer background
- Bold backdrop for a tech title in neon colours
- Texture plate for glitchy transitions or blends
- Stylish loop behind a lower-third in a gaming or music edit

## Avoid when
- Clean minimal designs, where the busy pattern fights text
- Footage overlays needing readability

## Pairs with
- SFX: organic bubbling/pop textures, soft electronic bleeps, wet cellular squish; light percussive ticks as cells shift.
- Looks: stripes, swirl, strands.
