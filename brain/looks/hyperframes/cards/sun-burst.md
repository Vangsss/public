---
slug: sun-burst
name: Sun Burst
category: Blocks / -
kind: block
install: npx hyperframes add sun-burst
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [retro, bold, vintage, graphic]
energy: medium
pace: slow
tags: [sunburst, rays, retro, cream, radial, shader, background, webgpu]
---
## Look
Fifteen cream-yellow rays fanning from a central point on black, fading out softly at the circular rim; thin black gaps between the rays. The wedge pattern rotates slowly.

## How it's built
- Single full-frame <canvas data-shader="SunBurst"> from the Shaders library (shaders.com, MIT); no GSAP timeline (data-no-timeline), motion is computed from seek time by the shader.
- Requires WebGPU in the render/preview environment (data-requires-webgpu); installs compositions/lib/shaders.iife.js plus one HTML file.
- No editable variables exposed; to restyle, edit the shader parameters in the HTML or layer a colour grade/blend mode over it.
- Runs only 2 s at 1920x1080: loop or stretch it under longer shots, and check the loop seam before relying on it.

## Use it for
- Retro or vintage poster backdrop behind a title or product
- Game-show or reveal burst behind a big number or winner
- Hero spotlight for a logo or character cut-out
- Mid-century-themed intro for a documentary or channel

## Avoid when
- Cold, techy or dark-mode brands
- Full-bleed needs; it fades to black at the corners

## Pairs with
- SFX: rising swell and cymbal-like shimmer, game-show 'ta-da' stinger, slow whoosh for rotation.
- Looks: spiral, stripes, lens-flare.
