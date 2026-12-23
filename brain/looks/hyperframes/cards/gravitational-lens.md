---
slug: gravitational-lens
name: Gravitational Lens
category: Transitions / Shader Transitions
kind: block
install: npx hyperframes add gravitational-lens
duration_s: 4
aspect: 16:9 1920x1080 (WebGL scene-to-scene transition; demo shows flat colour fields)
tech: [canvas, gsap, webgl]
mood: [dramatic, sci-fi, dark, intense]
energy: high
pace: medium
tags: [shader, transition, black-hole, gravity, lens, warp, chromatic, webgl, sci-fi]
---
## Look
The demo is two flat colour scenes on the left two-thirds of a 1920x1080 frame (dark-purple-to-magenta) beside a dark side panel titled 'Gravitational Lens' with its prompt text; Content warps toward a gravity well with chromatic aberration and event-horizon darkening. Because both demo scenes are solid colours, the warp itself is mostly invisible in the contact sheet and only the colour change over about 2 s shows. Deep purple-black to hot magenta (#10002b to #f20089); the sheet shows a dark void appearing on the left scene.

## How it's built
- WebGL fragment shader inside a canvas, 4 s composition: both demo scenes are captured to textures, the shader runs between t = 1.0 s and t = 3.0 s with an ease-in-out on u_progress (0 to 1), a pass-through shader draws the rest.
- Uniforms: u_from, u_to (scene textures), u_progress, u_resolution; one GSAP timeline ticks the progress from onUpdate (v: 0 to 1, 4 s, ease none).
- Registry description: Content warps toward a gravity well with chromatic aberration and event-horizon darkening.
- Fonts Bebas Neue / JetBrains Mono / Lato appear only in the demo side panel; the transition itself needs no fonts.
- Gotchas: needs WebGL in the render environment; the demo's scenes are DOM captured into textures, so swap them for your own scenes/clips and keep the 2 s window.

## Use it for
- Sci-fi or space video scene change.
- Sucking-into-a-hole transition for a 'rabbit hole' topic.
- Gaming or fantasy reveal.
- Dramatic cut into a new act in a story video.

## Avoid when
- Light, corporate or friendly tones.
- Wide landscape footage where the warp feels random.

## Pairs with
- SFX: Deep sub-bass rumble and suction sweep; Reverse-impact swell into the well; Dull boom on arrival.
- Looks: swirl-vortex, ripple-waves
