---
slug: cross-warp-morph
name: Cross Warp Morph
category: Transitions / Shader Transitions
kind: block
install: npx hyperframes add cross-warp-morph
duration_s: 4
aspect: 16:9 1920x1080 (WebGL scene-to-scene transition; demo shows flat colour fields)
tech: [canvas, gsap, webgl]
mood: [organic, dreamy, fluid, soft]
energy: medium
pace: medium
tags: [shader, transition, warp, morph, fbm, noise, dissolve, webgl, organic]
---
## Look
The demo is two flat colour scenes on the left two-thirds of a 1920x1080 frame (dark-green-to-lime) beside a dark side panel titled 'Cross-Warp Morph' with its prompt text; Both scenes displace along a shared FBM noise field in opposite directions, with a noise-driven blend boundary. Because both demo scenes are solid colours, the warp itself is mostly invisible in the contact sheet and only the colour change over about 2 s shows. Dark green to lime (#283618 to #a7c957) in the sheet.

## How it's built
- WebGL fragment shader inside a canvas, 4 s composition: both demo scenes are captured to textures, the shader runs between t = 1.0 s and t = 3.0 s with an ease-in-out on u_progress (0 to 1), a pass-through shader draws the rest.
- Uniforms: u_from, u_to (scene textures), u_progress, u_resolution; one GSAP timeline ticks the progress from onUpdate (v: 0 to 1, 4 s, ease none).
- Registry description: Both scenes displace along a shared FBM noise field in opposite directions, with a noise-driven blend boundary.
- Fonts Bebas Neue / JetBrains Mono / Lato appear only in the demo side panel; the transition itself needs no fonts.
- Gotchas: needs WebGL in the render environment; the demo's scenes are DOM captured into textures, so swap them for your own scenes/clips and keep the 2 s window.

## Use it for
- Dreamlike morph between two nature or travel scenes.
- Flashback or memory transition.
- Organic scene change in an art or ambient video.
- Smooth movement between two product states.

## Avoid when
- Rigid corporate or UI content.
- Quick cuts; the warp needs its full ~2 s.

## Pairs with
- SFX: Liquid swirl whoosh or morph sound; Soft pad swell; Subtle water-like shimmer.
- Looks: domain-warp-dissolve, swirl-vortex
