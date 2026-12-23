---
slug: ridged-burn
name: Ridged Burn
category: Transitions / Shader Transitions
kind: block
install: npx hyperframes add ridged-burn
duration_s: 4
aspect: 16:9 1920x1080 (WebGL scene-to-scene transition; demo shows flat colour fields)
tech: [canvas, gsap, webgl]
mood: [fiery, intense, dramatic, gritty]
energy: high
pace: medium
tags: [shader, transition, burn, fire, ridged-noise, lightning, embers, webgl, dramatic]
---
## Look
The demo is two flat colour scenes on the left two-thirds of a 1920x1080 frame (black-to-crimson) beside a dark side panel titled 'Ridged Burn' with its prompt text; abs(noise) creates sharp lightning-crack edges with a blackbody colour gradient and high-frequency ember sparks, burning the outgoing scene away. Because both demo scenes are solid colours, the warp itself is mostly invisible in the contact sheet and only the colour change over about 2 s shows. Black to crimson (#0b090a to #e5383b); the sheet shows bright white and orange crack-shaped burn edges spreading across black.

## How it's built
- WebGL fragment shader inside a canvas, 4 s composition: both demo scenes are captured to textures, the shader runs between t = 1.0 s and t = 3.0 s with an ease-in-out on u_progress (0 to 1), a pass-through shader draws the rest.
- Uniforms: u_from, u_to (scene textures), u_progress, u_resolution; one GSAP timeline ticks the progress from onUpdate (v: 0 to 1, 4 s, ease none).
- Registry description: abs(noise) creates sharp lightning-crack edges with a blackbody colour gradient and high-frequency ember sparks, burning the outgoing scene away.
- Fonts Bebas Neue / JetBrains Mono / Lato appear only in the demo side panel; the transition itself needs no fonts.
- Gotchas: needs WebGL in the render environment; the demo's scenes are DOM captured into textures, so swap them for your own scenes/clips and keep the 2 s window.

## Use it for
- Fire or burn-away change in a dramatic, gaming or true-crime video.
- Reveal after destruction ('before / after the fire').
- Intense beat-drop transition in a trailer.
- Horror or fantasy scene change.

## Avoid when
- Soft, friendly or corporate edits.
- Subject matter where burning imagery could be insensitive.

## Pairs with
- SFX: Fire whoosh and crackle; Deep boom at ignition; Ember sizzle tail.
- Looks: transitions-destruction, gravitational-lens
