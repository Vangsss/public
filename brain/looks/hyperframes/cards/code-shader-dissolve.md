---
slug: code-shader-dissolve
name: Code Shader Dissolve
category: Code / Code Animations
kind: block
install: npx hyperframes add code-shader-dissolve
duration_s: 7.0
aspect: 16:9 1920x1080
tech: [canvas, gsap, three, webgl]
mood: [cinematic, techy, dark, dramatic]
energy: medium
pace: medium
tags: [code, shader, dissolve, noise, three-js, chromatic, compile, reveal]
---
## Look
Dark frame that starts nearly empty, then a cyan-blue chromatic noise front sweeps across a rectangle, with the code letters flickering out of it, until the whole panel resolves to crisp syntax-highlighted code ('function compile(src) {...}') in a dark card, edges glowing slightly. Holds still at the end.

## How it's built
- three.js (r147) fragment shader with GSAP; the code resolves out of seeded noise with a chromatic dissolve front and edge glow.
- Code is pre-tokenised with Shiki at author time and baked into window.__TOKENS, so changing the snippet means re-baking tokens, not just editing text.
- 7 s; no composition variables; noise seed and front softness are in the shader code.
- Needs WebGL; the panel keeps a fixed card size.

## Use it for
- 'Compiling' themed reveal of code in a dev trailer or launch teaser
- Cold open for a coding-challenge or hackathon video
- Section reveal when switching from slides to code
- Glitch-style transition into a code card in a Shorts hook

## Avoid when
- Long snippets; the dissolve reads best on a few lines
- Calm, minimal brand moods

## Pairs with
- SFX: digital glitch/static crackle through the dissolve (~1-2 s), data-chirp zaps, a clean confirm tick when it resolves.
- Looks: code-particle-assemble, code-3d-extrude, wireframe-portal-title.
