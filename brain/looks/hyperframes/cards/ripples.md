---
slug: ripples
name: Ripples
category: Surfaces / Texture
kind: block
install: npx hyperframes add ripples
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [hypnotic, bold, graphic, stark]
energy: medium
pace: medium
tags: [ripples, concentric, rings, optical-illusion, shader, black-and-white, hypnotic, webgpu]
---
## Look
Hard-edged concentric black and white rings radiate from the centre of the frame, looking like a target or hypnosis disc. The central white dot grows as the rings expand outward. Pure black and white with no gradients, very high contrast.

## How it's built
- WebGPU shader on canvas from the shaders.com library (MIT); 2 s at 1920x1080.
- No variables; edit ring frequency and speed in the 2.4 KB source.
- Needs WebGPU; loop for longer.
- Great as a luma matte or blend layer.

## Use it for
- Hypnosis, focus or 'look here' moments in a comedic edit.
- Transition accelerator: ring wipe into the next scene.
- Music-video beat visual.
- Graphic backdrop for bold type.

## Avoid when
- Anything subtle or premium; the contrast is harsh.
- Viewers sensitive to flashing or strong patterns.

## Pairs with
- SFX: hypnotic wobble/oscillating synth, pulsing sub throbs on ring cycles, whoosh when used as a transition.
- Looks: falling-lines, halftone-field, gabor-noise
