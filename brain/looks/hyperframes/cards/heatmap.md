---
slug: heatmap
name: Heatmap
category: Blocks / -
kind: block
install: npx hyperframes add heatmap
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [vivid, energetic, scientific, bold]
energy: medium
pace: slow
tags: [orb, heatmap, thermal, purple, orange, shader, background, webgpu]
---
## Look
A round orb on black filled with banded thermal colours: orange-yellow rim at top-left, dark indigo bands and magenta-purple glow below. The bands drift and shift slowly like a gas giant or heat camera view.

## How it's built
- Single full-frame <canvas data-shader="Heatmap"> from the Shaders library (shaders.com, MIT); no GSAP timeline (data-no-timeline), motion is computed from seek time by the shader.
- Requires WebGPU in the render/preview environment (data-requires-webgpu); installs compositions/lib/shaders.iife.js plus one HTML file.
- No editable variables exposed; to restyle, edit the shader parameters in the HTML or layer a colour grade/blend mode over it.
- Runs only 2 s at 1920x1080: loop or stretch it under longer shots, and check the loop seam before relying on it.

## Use it for
- Energy / thermal / data-heat B-roll behind a stat in a science or finance video
- Hero orb for a heat-themed product or climate segment
- Abstract planet visual in a sci-fi title or podcast loop
- Section bumper for an analytics-themed explainer

## Avoid when
- Neutral or pastel brand look
- Needs for literal heatmap data; this is decorative

## Pairs with
- SFX: low thermal hum, subtle whoosh, crackle or sizzle texture, slow riser into a stat.
- Looks: nebula, holographic, light-edge.
