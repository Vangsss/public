---
slug: thermal-distortion
name: Thermal Distortion
category: Transitions / Shader Transitions
kind: block
install: npx hyperframes add thermal-distortion
duration_s: 4
aspect: 16:9 1920x1080 (WebGL scene-to-scene transition; demo shows flat colour fields)
tech: [canvas, gsap, webgl]
mood: [hot, hazy, dreamy, summery]
energy: low
pace: slow
tags: [shader, transition, heat-haze, thermal, shimmer, warm, fbm, webgl, desert]
---
## Look
The demo is two flat colour scenes on the left two-thirds of a 1920x1080 frame (slate-to-coral) beside a dark side panel titled 'Thermal Distortion' with its prompt text; FBM-driven heat shimmer rises from the bottom, with sine displacement modulated by noise and a warm haze. Because both demo scenes are solid colours, the warp itself is mostly invisible in the contact sheet and only the colour change over about 2 s shows. Slate to coral (#3d405b to #e07a5f) in the sheet.

## How it's built
- WebGL fragment shader inside a canvas, 4 s composition: both demo scenes are captured to textures, the shader runs between t = 1.0 s and t = 3.0 s with an ease-in-out on u_progress (0 to 1), a pass-through shader draws the rest.
- Uniforms: u_from, u_to (scene textures), u_progress, u_resolution; one GSAP timeline ticks the progress from onUpdate (v: 0 to 1, 4 s, ease none).
- Registry description: FBM-driven heat shimmer rises from the bottom, with sine displacement modulated by noise and a warm haze.
- Fonts Bebas Neue / JetBrains Mono / Lato appear only in the demo side panel; the transition itself needs no fonts.
- Gotchas: needs WebGL in the render environment; the demo's scenes are DOM captured into textures, so swap them for your own scenes/clips and keep the 2 s window.

## Use it for
- Desert, summer or road-trip scene change.
- Heat-haze shift into a new place or time.
- Mirage-style dream cut.
- Soft distort for a flashback.

## Avoid when
- Cold-weather or clinical topics.
- Edits that need a crisp, instant cut.

## Pairs with
- SFX: Soft airy wobble whoosh; Low warm drone; Distant shimmer or wind.
- Looks: ripple-waves, light-leak
