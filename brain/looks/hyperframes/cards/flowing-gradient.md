---
slug: flowing-gradient
name: Flowing Gradient
category: Blocks / -
kind: block
install: npx hyperframes add flowing-gradient
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [energetic, warm, modern, abstract]
energy: medium
pace: slow
tags: [background, gradient, orange, violet, flow, shader, vivid, webgpu]
---
## Look
Liquid bands of burnt orange, magenta-pink and electric violet on a deep indigo-black ground, folding and swirling in big smooth curves. Motion across 2 s is a slow sideways flow; no sharp edges.

## How it's built
- Single full-frame <canvas data-shader="FlowingGradient"> from the Shaders library (shaders.com, MIT); no GSAP timeline (data-no-timeline), motion is computed from seek time by the shader.
- Requires WebGPU in the render/preview environment (data-requires-webgpu); installs compositions/lib/shaders.iife.js plus one HTML file.
- No editable variables exposed; to restyle, edit the shader parameters in the HTML or layer a colour grade/blend mode over it.
- Runs only 2 s at 1920x1080: loop or stretch it under longer shots, and check the loop seam before relying on it.

## Use it for
- Backdrop for bold sans titles and lower-thirds on a creator channel
- Music-video or lyric-video background
- Sponsor or CTA card background in warm brand colours
- Transition plate between sections

## Avoid when
- Calm, minimal brand systems
- Anything that needs pure neutral colours

## Pairs with
- SFX: warm synth pad or low drone, slow whoosh/flutter as the bands swell, no sharp transients.
- Looks: swirl, mesh-gradient, blob.
