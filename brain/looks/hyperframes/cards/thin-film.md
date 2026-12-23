---
slug: thin-film
name: Thin Film
category: Blocks / -
kind: block
install: npx hyperframes add thin-film
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [iridescent, delicate, glossy, minimal]
energy: low
pace: slow
tags: [orb, soap-bubble, thin-film, iridescent, rainbow, shader, glass, webgpu]
---
## Look
A soap-bubble-style sphere on black: transparent dark centre with a thin rainbow rim that cycles green, yellow, magenta and cyan as the film shifts. Delicate and almost still.

## How it's built
- Single full-frame <canvas data-shader="ThinFilm"> from the Shaders library (shaders.com, MIT); no GSAP timeline (data-no-timeline), motion is computed from seek time by the shader.
- Requires WebGPU in the render/preview environment (data-requires-webgpu); installs compositions/lib/shaders.iife.js plus one HTML file.
- No editable variables exposed; to restyle, edit the shader parameters in the HTML or layer a colour grade/blend mode over it.
- Runs only 2 s at 1920x1080: loop or stretch it under longer shots, and check the loop seam before relying on it.

## Use it for
- Delicate bubble hero for beauty, wellness or kids content
- Soft logo-reveal plate with the logo in the clear centre
- Transition accent (zoom into the bubble)
- Product teaser for glass, skincare or perfume

## Avoid when
- Strong graphic or loud edits
- Anything that needs a filled, solid object

## Pairs with
- SFX: bubble-pop and glassy tinkle at start/end, soft airy pad, faint wind chimes.
- Looks: holographic, obsidian, hologram.
