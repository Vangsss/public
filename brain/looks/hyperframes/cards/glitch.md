---
slug: glitch
name: Glitch
category: Transitions / Shader Transitions
kind: block
install: npx hyperframes add glitch
duration_s: 4
aspect: 16:9 1920x1080 (WebGL scene-to-scene transition; demo shows flat colour fields)
tech: [canvas, gsap, webgl]
mood: [digital, edgy, techy, aggressive]
energy: high
pace: fast
tags: [shader, transition, glitch, scanlines, block-scramble, posterize, chromatic, webgl, cyber]
---
## Look
The demo is two flat colour scenes on the left two-thirds of a 1920x1080 frame (slate-to-coral) beside a dark side panel titled 'Glitch' with its prompt text; Scan lines, block scramble, chromatic aberration, brightness flicker and colour posterization corrupt the picture as the scenes swap. Because both demo scenes are solid colours, the warp itself is mostly invisible in the contact sheet and only the colour change over about 2 s shows. Slate to coral (#293241 to #ee6c4d) in the sheet.

## How it's built
- WebGL fragment shader inside a canvas, 4 s composition: both demo scenes are captured to textures, the shader runs between t = 1.0 s and t = 3.0 s with an ease-in-out on u_progress (0 to 1), a pass-through shader draws the rest.
- Uniforms: u_from, u_to (scene textures), u_progress, u_resolution; one GSAP timeline ticks the progress from onUpdate (v: 0 to 1, 4 s, ease none).
- Registry description: Scan lines, block scramble, chromatic aberration, brightness flicker and colour posterization corrupt the picture as the scenes swap.
- Fonts Bebas Neue / JetBrains Mono / Lato appear only in the demo side panel; the transition itself needs no fonts.
- Gotchas: needs WebGL in the render environment; the demo's scenes are DOM captured into textures, so swap them for your own scenes/clips and keep the 2 s window.

## Use it for
- Digital glitch cut in a hacker, gaming or cyber story.
- Error-moment gag in a tech video.
- Beat-drop transition in an edgy montage.
- Text-to-footage corruption reveal.

## Avoid when
- Calm or premium brand pieces.
- Audiences sensitive to flicker.

## Pairs with
- SFX: Glitch stutter and data-corruption burst; Static crackle; Bass hit at the peak (~2 s).
- Looks: rgb-glitch-text, transitions-distortion
