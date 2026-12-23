---
slug: strands
name: Strands
category: Blocks / -
kind: block
install: npx hyperframes add strands
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [elegant, techy, flowing, dark]
energy: low
pace: medium
tags: [lines, ribbons, strands, pink, blue, shader, background, webgpu]
---
## Look
Seven thin neon ribbons in pink, lilac, blue and cyan weave across black like crossing sine curves; they glide sideways and exchange colours as they pass. Fine strokes, no fill.

## How it's built
- Single full-frame <canvas data-shader="Strands"> from the Shaders library (shaders.com, MIT); no GSAP timeline (data-no-timeline), motion is computed from seek time by the shader.
- Requires WebGPU in the render/preview environment (data-requires-webgpu); installs compositions/lib/shaders.iife.js plus one HTML file.
- No editable variables exposed; to restyle, edit the shader parameters in the HTML or layer a colour grade/blend mode over it.
- Runs only 2 s at 1920x1080: loop or stretch it under longer shots, and check the loop seam before relying on it.

## Use it for
- Background for a tech product intro or AI feature explainer
- Neon accent plate behind a lower-third or logo
- Light-weight loop for music and lyric videos
- Transition bed between chapters

## Avoid when
- Bold, high-contrast poster looks
- Placements needing a visual centre; the strands run edge to edge

## Pairs with
- SFX: gentle synth pad, shimmering strings-like sweeps, soft glides; no hits.
- Looks: sine-wave, aurora, light-edge.
