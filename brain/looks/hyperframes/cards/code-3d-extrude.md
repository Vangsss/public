---
slug: code-3d-extrude
name: Code 3D Extrude
category: Code / Code Animations
kind: block
install: npx hyperframes add code-3d-extrude
duration_s: 8.0
aspect: 16:9 1920x1080
tech: [canvas, gsap, three, webgl]
mood: [techy, premium, dark, slick]
energy: medium
pace: medium
tags: [code, 3d, three-js, extrude, syntax-highlight, slab, developer, tutorial]
---
## Look
Near-black frame with a dark beveled glass slab holding syntax-highlighted code (pink keywords, purple function names, orange params, blue strings; sample is a JS 'loadConfig' function). The slab tumbles in tilted and in perspective, swings through 3D with a thin blue edge highlight, and settles flat to a readable rest.

## How it's built
- three.js (r147) + GSAP; the slab is lit, beveled geometry with the code drawn on an unlit canvas face so the Shiki colours stay vivid.
- Code is pre-tokenised with Shiki at author time and baked into window.__TOKENS, so changing the snippet means re-baking tokens, not just editing text.
- 8 s; no composition variables, so the snippet is edited in the HTML source along with the baked tokens.
- Needs WebGL; font is a monospace drawn to canvas (JetBrains-style).

## Use it for
- Opening shot of a coding tutorial or 'code reveal' hook
- Showing a key function when announcing a library or release
- Thumbnail-style hero for a dev YouTube intro
- Transition into a screen-recorded IDE walkthrough

## Avoid when
- Long files; the slab is sized for roughly 5 short lines
- Non-technical audiences

## Pairs with
- SFX: slab whoosh and metallic swing as it rotates (~0.2-2 s), soft thud/click on settle, subtle UI hum; optional keyboard blip.
- Looks: code-particle-assemble, code-shader-dissolve, code-highlight (follow-ups on the same snippet).
