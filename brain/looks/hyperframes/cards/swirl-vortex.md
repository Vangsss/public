---
slug: swirl-vortex
name: Swirl Vortex
category: Transitions / Shader Transitions
kind: block
install: npx hyperframes add swirl-vortex
duration_s: 4
aspect: 16:9 1920x1080 (WebGL scene-to-scene transition; demo shows flat colour fields)
tech: [canvas, gsap, webgl]
mood: [hypnotic, dreamy, fluid, magical]
energy: medium
pace: medium
tags: [shader, transition, swirl, vortex, spiral, fbm, twist, webgl, magic]
---
## Look
The demo is two flat colour scenes on the left two-thirds of a 1920x1080 frame (teal-to-mint) beside a dark side panel titled 'Swirl Vortex' with its prompt text; Both scenes swirl in opposite directions along an FBM-warped spiral path, an organic twist from one scene into the next. Because both demo scenes are solid colours, the warp itself is mostly invisible in the contact sheet and only the colour change over about 2 s shows. Dark teal to mint-green (#073b4c to #06d6a0) in the sheet.

## How it's built
- WebGL fragment shader inside a canvas, 4 s composition: both demo scenes are captured to textures, the shader runs between t = 1.0 s and t = 3.0 s with an ease-in-out on u_progress (0 to 1), a pass-through shader draws the rest.
- Uniforms: u_from, u_to (scene textures), u_progress, u_resolution; one GSAP timeline ticks the progress from onUpdate (v: 0 to 1, 4 s, ease none).
- Registry description: Both scenes swirl in opposite directions along an FBM-warped spiral path, an organic twist from one scene into the next.
- Fonts Bebas Neue / JetBrains Mono / Lato appear only in the demo side panel; the transition itself needs no fonts.
- Gotchas: needs WebGL in the render environment; the demo's scenes are DOM captured into textures, so swap them for your own scenes/clips and keep the 2 s window.

## Use it for
- Magical or dream scene change in a fantasy or kids' video.
- Spin-into-the-next-topic transition.
- Cartoon portal effect.
- Hypnotic cut in a music or art video.

## Avoid when
- Corporate or news content.
- Footage with strong horizon lines that will look twisted.

## Pairs with
- SFX: Magical glissando or twist whoosh; Wind-swirl air; Soft chime on arrival.
- Looks: gravitational-lens, cross-warp-morph
