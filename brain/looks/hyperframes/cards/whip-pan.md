---
slug: whip-pan
name: Whip Pan
category: Transitions / Shader Transitions
kind: block
install: npx hyperframes add whip-pan
duration_s: 4
aspect: 16:9 1920x1080 (WebGL scene-to-scene transition; demo shows flat colour fields)
tech: [canvas, gsap, webgl]
mood: [fast, energetic, dynamic, sleek]
energy: high
pace: fast
tags: [shader, transition, whip-pan, motion-blur, slide, camera, directional-blur, webgl, speed]
---
## Look
The demo is two flat colour scenes on the left two-thirds of a 1920x1080 frame (navy-to-sky-blue) beside a dark side panel titled 'Whip Pan' with its prompt text; Both scenes slide horizontally with a 10-sample directional motion blur, simulating a fast camera whip pan. Because both demo scenes are solid colours, the warp itself is mostly invisible in the contact sheet and only the colour change over about 2 s shows. Dark navy to sky blue (#0b132b to #48bfe3) in the sheet.

## How it's built
- WebGL fragment shader inside a canvas, 4 s composition: both demo scenes are captured to textures, the shader runs between t = 1.0 s and t = 3.0 s with an ease-in-out on u_progress (0 to 1), a pass-through shader draws the rest.
- Uniforms: u_from, u_to (scene textures), u_progress, u_resolution; one GSAP timeline ticks the progress from onUpdate (v: 0 to 1, 4 s, ease none).
- Registry description: Both scenes slide horizontally with a 10-sample directional motion blur, simulating a fast camera whip pan.
- Fonts Bebas Neue / JetBrains Mono / Lato appear only in the demo side panel; the transition itself needs no fonts.
- Gotchas: needs WebGL in the render environment; the demo's scenes are DOM captured into textures, so swap them for your own scenes/clips and keep the 2 s window.

## Use it for
- Fast cut between two angles or locations in a vlog or travel video.
- Snappy transition in an energetic ad.
- Sports or action montage.
- Hook-to-intro whip.

## Avoid when
- Slow, contemplative edits.
- Vertical formats unless you change the pan axis.

## Pairs with
- SFX: Sharp whoosh matching the pan direction; Short air-slap hit at the midpoint; Quick swish tail.
- Looks: transitions-push, cinematic-zoom
