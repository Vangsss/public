---
slug: aurora
name: Aurora
category: Blocks / -
kind: block
install: npx hyperframes add aurora
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [calm, ethereal, night, dreamy]
energy: low
pace: slow
tags: [background, aurora, shader, webgpu, green, violet, ambient, loop]
---
## Look
Black frame with a soft glowing curtain: violet and magenta band across the top fading into bright emerald-green draped down the right and centre. Blurry, painterly, very slow drift; the six frames barely change.

## How it's built
- Single full-frame <canvas data-shader="Aurora"> from the Shaders library (shaders.com, MIT); no GSAP timeline (data-no-timeline), motion is computed from seek time by the shader.
- Requires WebGPU in the render/preview environment (data-requires-webgpu); installs compositions/lib/shaders.iife.js plus one HTML file.
- No editable variables exposed; to restyle, edit the shader parameters in the HTML or layer a colour grade/blend mode over it.
- Runs only 2 s at 1920x1080: loop or stretch it under longer shots, and check the loop seam before relying on it.

## Use it for
- Ambient backdrop behind a title or lower-third in a travel, space or relaxation video
- Intro bed for a podcast or music-visualiser style upload
- Background for a quote card or chapter title with white text on top
- Lo-fi / ambient YouTube loop where the visual only needs to breathe

## Avoid when
- Needing readable detail; it is a blur wash, not a scene
- Environments without WebGPU rendering

## Pairs with
- SFX: long airy pad or wind bed under the whole loop, optional soft shimmer/chime swells every few seconds; nothing percussive.
- Looks: nebula, starfield, glass-shard-title (put the title over it), canopy-part-title for a nature switch.
