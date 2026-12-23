---
slug: falling-lines
name: Falling Lines
category: Surfaces / Texture
kind: block
install: npx hyperframes add falling-lines
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [minimal, graphic, kinetic, stark]
energy: medium
pace: fast
tags: [lines, rain, matrix-like, shader, texture, background, white-on-black, webgpu]
---
## Look
Thin vertical white lines streak down a pure black frame at varied speeds, each with a fading gradient trail, like rain or code falling in a high-contrast monochrome pattern. Density is spread across the frame; there is no text or colour. Slightly different heights and brightnesses give depth.

## How it's built
- WebGPU shader on canvas from the shaders.com library (MIT); 2 s clip at 1920x1080.
- No variables; tweak the shader parameters (count, speed, trail length) in the 2.5 KB source.
- Needs WebGPU at render time; loop it for longer holds.
- Black background baked in; blend with screen/lighten over footage.

## Use it for
- Matrix/rain style backdrop behind cyber or tech titles.
- Transition texture layered with screen blend.
- Typography stage for white title text.
- Overlay on dark footage for rain-like energy.

## Avoid when
- Colourful or warm-toned designs unless tinted.
- Long unlooped holds, since the clip is 2 s.

## Pairs with
- SFX: digital rain hiss, soft rising static, light high-pitch ticks for individual streaks.
- Looks: gabor-noise, grain-overlay, oscilloscope-trace
