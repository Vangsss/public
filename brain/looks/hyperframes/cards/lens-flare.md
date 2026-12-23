---
slug: lens-flare
name: Lens Flare
category: Blocks / -
kind: block
install: npx hyperframes add lens-flare
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [cinematic, subtle, optical, dark]
energy: low
pace: slow
tags: [lens-flare, star-burst, light, overlay, shader, anamorphic, halo, webgpu]
---
## Look
A tiny white star burst with six faint spikes at upper left, and a huge faint ring with a rainbow-edged rim sweeping across the right half, all on near-black. Very dim and slow; it shimmers rather than moves.

## How it's built
- Single full-frame <canvas data-shader="LensFlare"> from the Shaders library (shaders.com, MIT); no GSAP timeline (data-no-timeline), motion is computed from seek time by the shader.
- Requires WebGPU in the render/preview environment (data-requires-webgpu); installs compositions/lib/shaders.iife.js plus one HTML file.
- No editable variables exposed; to restyle, edit the shader parameters in the HTML or layer a colour grade/blend mode over it.
- Runs only 2 s at 1920x1080: loop or stretch it under longer shots, and check the loop seam before relying on it. On black, so use Screen/Add blend over footage rather than opaque.

## Use it for
- Screen-blended light accent over a hero shot or logo reveal
- Cinematic title card with a camera-flare glint
- Space / sci-fi intro with a star glare
- Accent glint when a product or word is introduced

## Avoid when
- Footage that already has flares, since it will look doubled
- If you cannot use blend modes; the black background will cover the clip

## Pairs with
- SFX: airy cinematic shimmer, soft lens-glint chime when it brightens, low sub swell, subtle hiss.
- Looks: light-edge, godrays, sun-burst.
