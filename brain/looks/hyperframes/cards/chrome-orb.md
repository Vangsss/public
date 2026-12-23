---
slug: chrome-orb
name: Chrome Orb
category: Blocks / -
kind: block
install: npx hyperframes add chrome-orb
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [premium, sleek, techy, minimal]
energy: low
pace: slow
tags: [orb, chrome, sphere, reflection, shader, hero, dark, webgpu]
---
## Look
A mirror-chrome sphere centred on black: white studio softbox reflected on top, dark blue lower half, thin orange flecks at the left and right rims. It barely moves across the 2 s; the highlight shimmers slightly.

## How it's built
- Single full-frame <canvas data-shader="Chrome"> from the Shaders library (shaders.com, MIT); no GSAP timeline (data-no-timeline), motion is computed from seek time by the shader.
- Requires WebGPU in the render/preview environment (data-requires-webgpu); installs compositions/lib/shaders.iife.js plus one HTML file.
- No editable variables exposed; to restyle, edit the shader parameters in the HTML or layer a colour grade/blend mode over it.
- Runs only 2 s at 1920x1080: loop or stretch it under longer shots, and check the loop seam before relying on it. The sphere sits centre-left in frame, so leave composition space for a headline.

## Use it for
- Centrepiece orb for an AI / tech product teaser
- Backdrop behind a spoken intro on a futuristic channel
- Logo-reveal holding visual before the brand mark fades in
- Loopable B-roll for a podcast or music release cover

## Avoid when
- Warm, organic or kids-oriented brands
- When the focal point must be off-centre without repositioning

## Pairs with
- SFX: low sub-bass hum, glassy ping when the logo fades in, subtle metallic shimmer riser; no busy percussion.
- Looks: liquid-metal, plastic, obsidian (same orb family); follows frost-sequence-camera-orbit.
