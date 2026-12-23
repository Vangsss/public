---
slug: light-leak
name: Light Leak
category: Transitions / Shader Transitions
kind: block
install: npx hyperframes add light-leak
duration_s: 4
aspect: 16:9 1920x1080 (WebGL scene-to-scene transition; demo shows flat colour fields)
tech: [canvas, gsap, webgl]
mood: [warm, filmic, nostalgic, glowing]
energy: low
pace: slow
tags: [shader, transition, light-leak, aces, film, warm, flare, webgl, nostalgia]
---
## Look
The demo is two flat colour scenes on the left two-thirds of a 1920x1080 frame (teal-to-orange) beside a dark side panel titled 'Light Leak' with its prompt text; A Beer-Lambert exponential falloff with ACES tone mapping and a directional flare streak sweeps a warm glow across the cut. Because both demo scenes are solid colours, the warp itself is mostly invisible in the contact sheet and only the colour change over about 2 s shows. Dark teal to orange (#001524 to #fb8b24); the sheet shows a warm beige glow washing from upper left.

## How it's built
- WebGL fragment shader inside a canvas, 4 s composition: both demo scenes are captured to textures, the shader runs between t = 1.0 s and t = 3.0 s with an ease-in-out on u_progress (0 to 1), a pass-through shader draws the rest.
- Uniforms: u_from, u_to (scene textures), u_progress, u_resolution; one GSAP timeline ticks the progress from onUpdate (v: 0 to 1, 4 s, ease none).
- Registry description: A Beer-Lambert exponential falloff with ACES tone mapping and a directional flare streak sweeps a warm glow across the cut.
- Fonts Bebas Neue / JetBrains Mono / Lato appear only in the demo side panel; the transition itself needs no fonts.
- Gotchas: needs WebGL in the render environment; the demo's scenes are DOM captured into textures, so swap them for your own scenes/clips and keep the 2 s window.

## Use it for
- Warm memory or flashback cut in a vlog or music video.
- Wedding, travel or lifestyle scene change.
- Intro warmth on a brand film.
- Film-look transition between clips.

## Avoid when
- Cold, techy or minimalist styles.
- Dark scenes where the orange flare overpowers.

## Pairs with
- SFX: Warm airy whoosh or reversed cymbal; Soft glimmer or shimmer at the peak; Gentle pad swell.
- Looks: organic-light-leak-overlay, flash-through-white
