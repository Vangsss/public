---
slug: cinematic-zoom
name: Cinematic Zoom
category: Transitions / Shader Transitions
kind: block
install: npx hyperframes add cinematic-zoom
duration_s: 4
aspect: 16:9 1920x1080 (WebGL scene-to-scene transition; demo shows flat colour fields)
tech: [canvas, gsap, webgl]
mood: [dramatic, cinematic, energetic, bold]
energy: high
pace: fast
tags: [shader, transition, zoom-blur, radial-blur, cinematic, webgl, punch-in, scene-change, impact]
---
## Look
The demo is two flat colour scenes on the left two-thirds of a 1920x1080 frame (indigo-to-gold) beside a dark side panel titled 'Cinematic Zoom' with its prompt text; Both scenes zoom-blur with a per-channel radial offset: the outgoing scene zooms outward while the incoming scene zooms in from tight. Because both demo scenes are solid colours, the warp itself is mostly invisible in the contact sheet and only the colour change over about 2 s shows. Deep indigo to gold (#3d348b to #f7b801) in the sheet.

## How it's built
- WebGL fragment shader inside a canvas, 4 s composition: both demo scenes are captured to textures, the shader runs between t = 1.0 s and t = 3.0 s with an ease-in-out on u_progress (0 to 1), a pass-through shader draws the rest.
- Uniforms: u_from, u_to (scene textures), u_progress, u_resolution; one GSAP timeline ticks the progress from onUpdate (v: 0 to 1, 4 s, ease none).
- Registry description: Both scenes zoom-blur with a per-channel radial offset: the outgoing scene zooms outward while the incoming scene zooms in from tight.
- Fonts Bebas Neue / JetBrains Mono / Lato appear only in the demo side panel; the transition itself needs no fonts.
- Gotchas: needs WebGL in the render environment; the demo's scenes are DOM captured into textures, so swap them for your own scenes/clips and keep the 2 s window.

## Use it for
- Punchy scene change between two action or travel shots.
- Hook-to-intro cut in a trailer or hype video.
- Reveal of a product from a close-up to a wide.
- Beat-drop transition in a montage.

## Avoid when
- Calm, intimate edits.
- Frames with fine text that must stay readable.

## Pairs with
- SFX: Big whoosh with doppler rise; Boom or impact at the midpoint (~2 s); Quick air-sweep tail.
- Looks: transitions-scale, whip-pan
