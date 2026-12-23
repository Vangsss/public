---
slug: ripple-waves
name: Ripple Waves
category: Transitions / Shader Transitions
kind: block
install: npx hyperframes add ripple-waves
duration_s: 4
aspect: 16:9 1920x1080 (WebGL scene-to-scene transition; demo shows flat colour fields)
tech: [canvas, gsap, webgl]
mood: [fluid, calm, dreamy, soft]
energy: low
pace: medium
tags: [shader, transition, ripple, water, waves, distortion, concentric, webgl, dream]
---
## Look
The demo is two flat colour scenes on the left two-thirds of a 1920x1080 frame (teal-to-yellow) beside a dark side panel titled 'Ripple Waves' with its prompt text; Exponential sine waves with sharp crests and broad troughs ripple both scenes in opposite phases, like a pebble in water. Because both demo scenes are solid colours, the warp itself is mostly invisible in the contact sheet and only the colour change over about 2 s shows. Deep teal to sand-yellow (#264653 to #e9c46a); the sheet shows faint concentric rings.

## How it's built
- WebGL fragment shader inside a canvas, 4 s composition: both demo scenes are captured to textures, the shader runs between t = 1.0 s and t = 3.0 s with an ease-in-out on u_progress (0 to 1), a pass-through shader draws the rest.
- Uniforms: u_from, u_to (scene textures), u_progress, u_resolution; one GSAP timeline ticks the progress from onUpdate (v: 0 to 1, 4 s, ease none).
- Registry description: Exponential sine waves with sharp crests and broad troughs ripple both scenes in opposite phases, like a pebble in water.
- Fonts Bebas Neue / JetBrains Mono / Lato appear only in the demo side panel; the transition itself needs no fonts.
- Gotchas: needs WebGL in the render environment; the demo's scenes are DOM captured into textures, so swap them for your own scenes/clips and keep the 2 s window.

## Use it for
- Dream, memory or underwater scene change.
- Water-themed topic or travel video.
- Gentle transition into a flashback.
- Reaction to something 'sinking in' moment.

## Avoid when
- High-energy or hard-cut styles.
- Frames with straight text lines that will visibly wobble.

## Pairs with
- SFX: Water drip or droplet plop at the start; Soft ripple whoosh; Airy pad tail.
- Looks: thermal-distortion, swirl-vortex
