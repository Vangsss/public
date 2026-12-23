---
slug: color-wheel
name: Color Wheel
category: Blocks / -
kind: block
install: npx hyperframes add color-wheel
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [bold, playful, vivid, abstract]
energy: medium
pace: slow
tags: [background, rainbow, gradient, shader, vivid, hue, loop, webgpu]
---
## Look
Full-frame vertical-band gradient running red-orange, yellow, lime, green, teal and aqua left to right. Across the 2 s the whole spectrum slides sideways, so colours shift from red/yellow towards green/cyan. Fully saturated, no black.

## How it's built
- Single full-frame <canvas data-shader="ColorWheel"> from the Shaders library (shaders.com, MIT); no GSAP timeline (data-no-timeline), motion is computed from seek time by the shader.
- Requires WebGPU in the render/preview environment (data-requires-webgpu); installs compositions/lib/shaders.iife.js plus one HTML file.
- No editable variables exposed; to restyle, edit the shader parameters in the HTML or layer a colour grade/blend mode over it.
- Runs only 2 s at 1920x1080: loop or stretch it under longer shots, and check the loop seam before relying on it.

## Use it for
- Loud backdrop for a kids or creator-channel thumbnail-style title
- Colour-cycling transition plate between sections
- Pride / festival / music-event promo backgrounds
- Base layer to blend (multiply, overlay) over footage for a hue-shift look

## Avoid when
- Serious or premium brand pieces
- Text-heavy overlays; the busy saturated colours fight with white or black type

## Pairs with
- SFX: playful rising swoosh or glissando over the colour slide, pop/zing on strong hue changes, upbeat pulse.
- Looks: swirl, mesh-gradient, stripes.
