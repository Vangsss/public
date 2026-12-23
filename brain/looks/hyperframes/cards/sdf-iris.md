---
slug: sdf-iris
name: SDF Iris
category: Transitions / Shader Transitions
kind: block
install: npx hyperframes add sdf-iris
duration_s: 4
aspect: 16:9 1920x1080 (WebGL scene-to-scene transition; demo shows flat colour fields)
tech: [canvas, gsap, webgl]
mood: [clean, cinematic, glowing, classic]
energy: medium
pace: medium
tags: [shader, transition, iris, circle, sdf, glow, reveal, webgl, spotlight]
---
## Look
The demo is two flat colour scenes on the left two-thirds of a 1920x1080 frame (blue-to-yellow) beside a dark side panel titled 'SDF Iris' with its prompt text; An aspect-corrected circle SDF opens from the centre with a triple onion-ring glow and warm exponential falloff. Because both demo scenes are solid colours, the warp itself is mostly invisible in the contact sheet and only the colour change over about 2 s shows. Deep blue to yellow (#003049 to #ffc300); the sheet shows a glowing yellow disc opening in the centre.

## How it's built
- WebGL fragment shader inside a canvas, 4 s composition: both demo scenes are captured to textures, the shader runs between t = 1.0 s and t = 3.0 s with an ease-in-out on u_progress (0 to 1), a pass-through shader draws the rest.
- Uniforms: u_from, u_to (scene textures), u_progress, u_resolution; one GSAP timeline ticks the progress from onUpdate (v: 0 to 1, 4 s, ease none).
- Registry description: An aspect-corrected circle SDF opens from the centre with a triple onion-ring glow and warm exponential falloff.
- Fonts Bebas Neue / JetBrains Mono / Lato appear only in the demo side panel; the transition itself needs no fonts.
- Gotchas: needs WebGL in the render environment; the demo's scenes are DOM captured into textures, so swap them for your own scenes/clips and keep the 2 s window.

## Use it for
- Iris-open reveal for a title or subject in the centre.
- Spotlight-style transition into a bright scene.
- Cartoon or retro iris out/in.
- Product reveal from a centred circle.

## Avoid when
- Off-centre subjects without adjusting the centre.
- Cold, serious tones; the warm ring glow is characteristic.

## Pairs with
- SFX: Whoosh with a bright shimmer as the circle opens; Pop or sparkle at the open; Soft glow tail.
- Looks: transitions-radial, light-leak
