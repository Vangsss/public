---
slug: domain-warp-dissolve
name: Domain Warp Dissolve
category: Transitions / Shader Transitions
kind: block
install: npx hyperframes add domain-warp-dissolve
duration_s: 4
aspect: 16:9 1920x1080 (WebGL scene-to-scene transition; demo shows flat colour fields)
tech: [canvas, gsap, webgl]
mood: [psychedelic, futuristic, fluid, glowing]
energy: medium
pace: medium
tags: [shader, transition, domain-warp, fbm, dissolve, iridescent, glow, webgl, abstract]
---
## Look
The demo is two flat colour scenes on the left two-thirds of a 1920x1080 frame (navy-to-aqua with iridescent edges) beside a dark side panel titled 'Domain Warp Dissolve' with its prompt text; Cascaded fbm(p + fbm(p)) displaces both scenes along a warp field with an iridescent cosine-palette edge glow. Because both demo scenes are solid colours, the warp itself is mostly invisible in the contact sheet and only the colour change over about 2 s shows. Dark navy to bright aqua (#0d1b2a to #00f5d4); the sheet shows pink, violet and blue iridescent blobs along the dissolve edge.

## How it's built
- WebGL fragment shader inside a canvas, 4 s composition: both demo scenes are captured to textures, the shader runs between t = 1.0 s and t = 3.0 s with an ease-in-out on u_progress (0 to 1), a pass-through shader draws the rest.
- Uniforms: u_from, u_to (scene textures), u_progress, u_resolution; one GSAP timeline ticks the progress from onUpdate (v: 0 to 1, 4 s, ease none).
- Registry description: Cascaded fbm(p + fbm(p)) displaces both scenes along a warp field with an iridescent cosine-palette edge glow.
- Fonts Bebas Neue / JetBrains Mono / Lato appear only in the demo side panel; the transition itself needs no fonts.
- Gotchas: needs WebGL in the render environment; the demo's scenes are DOM captured into textures, so swap them for your own scenes/clips and keep the 2 s window.

## Use it for
- Futuristic or AI-themed scene change.
- Dissolve into a concept or abstract visual in an explainer.
- Music video or visualiser transition.
- Colourful intro-to-main change.

## Avoid when
- Serious or documentary tone.
- Photoreal footage where iridescent edges look off-brand.

## Pairs with
- SFX: Shimmering sweep with airy synth glide; Glassy swell; Soft impact at the reveal.
- Looks: cross-warp-morph, thermal-distortion
