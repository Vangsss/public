---
slug: light-edge
name: Light Edge
category: Blocks / -
kind: block
install: npx hyperframes add light-edge
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [sleek, glowing, futuristic, clean]
energy: medium
pace: medium
tags: [ring, glow, gradient, orb, edge-light, shader, assistant, webgpu]
---
## Look
A thin glowing ring on black: the circle is dark inside and its rim gradients between hot pink, violet, white and cyan. The colour highlight travels around the circumference over the 2 s, like a voice-assistant or charging ring.

## How it's built
- Single full-frame <canvas data-shader="LightEdge"> from the Shaders library (shaders.com, MIT); no GSAP timeline (data-no-timeline), motion is computed from seek time by the shader.
- Requires WebGPU in the render/preview environment (data-requires-webgpu); installs compositions/lib/shaders.iife.js plus one HTML file.
- No editable variables exposed; to restyle, edit the shader parameters in the HTML or layer a colour grade/blend mode over it.
- Runs only 2 s at 1920x1080: loop or stretch it under longer shots, and check the loop seam before relying on it.

## Use it for
- AI-assistant listening/thinking indicator in a tech video
- Loader or progress ring background behind a stat
- Neon ring that frames a logo or title in the centre
- Transition accent between product feature segments

## Avoid when
- Warm, organic or analog moods
- When the centre must be filled; the ring is hollow

## Pairs with
- SFX: soft sweeping synth whoosh circling the stereo field, voice-assistant 'wake' chirp, subtle electrical hum.
- Looks: hologram, chrome-orb, liquid-metal.
