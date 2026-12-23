---
slug: flash-through-white
name: Flash Through White
category: Transitions / Shader Transitions
kind: block
install: npx hyperframes add flash-through-white
duration_s: 4
aspect: 16:9 1920x1080 (WebGL scene-to-scene transition; demo shows flat colour fields)
tech: [canvas, gsap, webgl]
mood: [clean, bright, punchy, simple]
energy: medium
pace: fast
tags: [shader, transition, flash, white-flash, exposure, dip-to-white, webgl, scene-change, beat]
---
## Look
The demo is two flat colour scenes on the left two-thirds of a 1920x1080 frame (navy-to-amber via white) beside a dark side panel titled 'Flash Through White' with its prompt text; Both scenes brighten to a white midpoint; works on dark backgrounds where a dip to black would be invisible. Because both demo scenes are solid colours, the warp itself is mostly invisible in the contact sheet and only the colour change over about 2 s shows. Near-black navy to amber (#03071e to #ffba08); the sheet passes through a pale grey and cream before landing.

## How it's built
- WebGL fragment shader inside a canvas, 4 s composition: both demo scenes are captured to textures, the shader runs between t = 1.0 s and t = 3.0 s with an ease-in-out on u_progress (0 to 1), a pass-through shader draws the rest.
- Uniforms: u_from, u_to (scene textures), u_progress, u_resolution; one GSAP timeline ticks the progress from onUpdate (v: 0 to 1, 4 s, ease none).
- Registry description: Both scenes brighten to a white midpoint; works on dark backgrounds where a dip to black would be invisible.
- Fonts Bebas Neue / JetBrains Mono / Lato appear only in the demo side panel; the transition itself needs no fonts.
- Gotchas: needs WebGL in the render environment; the demo's scenes are DOM captured into textures, so swap them for your own scenes/clips and keep the 2 s window.

## Use it for
- Beat-matched flash between shots in a montage.
- Camera-flash style cut in a fashion or event video.
- Transition from a dark scene into a bright one.
- Photo-shoot or paparazzi gag.

## Avoid when
- Photosensitive-viewer contexts (strong flash).
- Light scenes where the flash adds nothing.

## Pairs with
- SFX: Camera flash pop; Short riser into the flash; Reverb tail or air hit after the flash.
- Looks: beat-freeze-cut, transitions-light
