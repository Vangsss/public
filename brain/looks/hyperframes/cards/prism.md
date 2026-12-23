---
slug: prism
name: Prism
category: Blocks / -
kind: block
install: npx hyperframes add prism
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [vivid, optical, cinematic, clean]
energy: low
pace: slow
tags: [prism, light-beam, rainbow, dispersion, dark, shader, spectrum, webgpu]
---
## Look
A thin white beam enters from the upper left on black and hits a point mid-frame, then fans out to the lower right into a soft spectrum: magenta and red at the top edge, yellow and green below. The spectrum slowly turns.

## How it's built
- Single full-frame <canvas data-shader="Prism"> from the Shaders library (shaders.com, MIT); no GSAP timeline (data-no-timeline), motion is computed from seek time by the shader.
- Requires WebGPU in the render/preview environment (data-requires-webgpu); installs compositions/lib/shaders.iife.js plus one HTML file.
- No editable variables exposed; to restyle, edit the shader parameters in the HTML or layer a colour grade/blend mode over it.
- Runs only 2 s at 1920x1080: loop or stretch it under longer shots, and check the loop seam before relying on it.

## Use it for
- Dark Side of the Moon-style title or music-themed intro
- Clarity, light or optics explainer backdrop
- Gradient accent plate behind text on a premium channel
- Transition accent as a beam flares across the frame

## Avoid when
- Anything needing a defined crisp prism object; only the light is rendered
- Brand-colour-constrained designs

## Pairs with
- SFX: airy shimmer, bell-like tone as the beam splits, soft sweep whoosh; gentle synth pad.
- Looks: lens-flare, godrays, holographic.
