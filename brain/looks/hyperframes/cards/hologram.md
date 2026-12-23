---
slug: hologram
name: Hologram
category: Blocks / -
kind: block
install: npx hyperframes add hologram
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [sci-fi, techy, clean, cool]
energy: medium
pace: medium
tags: [orb, hologram, scan-lines, rings, cyan, shader, sci-fi, webgpu]
---
## Look
Pale cyan-blue sphere on black filled with fine horizontal scan lines and concentric rings. A bright dot at the centre pulses outward as a ring, then collapses back, repeating like radar pings, with slight flicker.

## How it's built
- Single full-frame <canvas data-shader="Hologram"> from the Shaders library (shaders.com, MIT); no GSAP timeline (data-no-timeline), motion is computed from seek time by the shader.
- Requires WebGPU in the render/preview environment (data-requires-webgpu); installs compositions/lib/shaders.iife.js plus one HTML file.
- No editable variables exposed; to restyle, edit the shader parameters in the HTML or layer a colour grade/blend mode over it.
- Runs only 2 s at 1920x1080: loop or stretch it under longer shots, and check the loop seam before relying on it.

## Use it for
- HUD / interface hologram for a sci-fi or AI-assistant segment
- Radar or scanning transition in a tech explainer
- Loading / thinking indicator behind a voiceover
- Futuristic product teaser backdrop for a gadget review

## Avoid when
- Natural, warm, or analog moods
- Text-heavy slides; the scan-line pattern vibrates under type

## Pairs with
- SFX: sonar ping/blip each time the ring expands, soft electric hum, digital flicker crackle, short data-chirp cascade.
- Looks: hologram family: holographic, light-edge, sine-wave.
