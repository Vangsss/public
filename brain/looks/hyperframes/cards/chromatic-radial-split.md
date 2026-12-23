---
slug: chromatic-radial-split
name: Chromatic Radial Split
category: Transitions / Shader Transitions
kind: block
install: npx hyperframes add chromatic-radial-split
duration_s: 4
aspect: 16:9 1920x1080 (WebGL scene-to-scene transition; demo shows flat colour fields)
tech: [canvas, gsap, webgl]
mood: [slick, techy, modern, sharp]
energy: medium
pace: fast
tags: [shader, transition, chromatic-aberration, rgb-split, radial, webgl, scene-change, tech, glitch-lite]
---
## Look
The demo is two flat colour scenes on the left two-thirds of a 1920x1080 frame (navy-to-violet) beside a dark side panel titled 'Chromatic Radial Split' with its prompt text; RGB channels separate and converge radially: the outgoing scene splits outward while the incoming scene converges inward, crossfading as it goes. Because both demo scenes are solid colours, the warp itself is mostly invisible in the contact sheet and only the colour change over about 2 s shows. Navy to indigo-violet (#22223b to #7678ed) in the sheet.

## How it's built
- WebGL fragment shader inside a canvas, 4 s composition: both demo scenes are captured to textures, the shader runs between t = 1.0 s and t = 3.0 s with an ease-in-out on u_progress (0 to 1), a pass-through shader draws the rest.
- Uniforms: u_from, u_to (scene textures), u_progress, u_resolution; one GSAP timeline ticks the progress from onUpdate (v: 0 to 1, 4 s, ease none).
- Registry description: RGB channels separate and converge radially: the outgoing scene splits outward while the incoming scene converges inward, crossfading as it goes.
- Fonts Bebas Neue / JetBrains Mono / Lato appear only in the demo side panel; the transition itself needs no fonts.
- Gotchas: needs WebGL in the render environment; the demo's scenes are DOM captured into textures, so swap them for your own scenes/clips and keep the 2 s window.

## Use it for
- Cut between two screen recordings or product shots with a tech feel.
- Section change in a cyber or music-tech video.
- Beat-synced cut where a plain crossfade is too soft.
- Intro-to-main transition in a gaming or app promo.

## Avoid when
- Gentle, warm or documentary pieces.
- Text-heavy scenes: the RGB split hurts legibility mid-transition.

## Pairs with
- SFX: Short rising whoosh through the split; Light digital zap or glitch tick at the peak (~2 s); Soft impact as the new scene settles.
- Looks: glitch, cinematic-zoom
