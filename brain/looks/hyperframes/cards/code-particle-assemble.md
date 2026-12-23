---
slug: code-particle-assemble
name: Code Particle Assemble
category: Code / Code Animations
kind: block
install: npx hyperframes add code-particle-assemble
duration_s: 8.0
aspect: 16:9 1920x1080
tech: [canvas, gsap, three, webgl]
mood: [cinematic, techy, dark, dramatic]
energy: high
pace: medium
tags: [code, particles, three-js, assemble, gpu, syntax-highlight, reveal, hook]
---
## Look
A black frame spattered with thousands of white specks, which rush towards the middle and settle into the exact glyph pixels of syntax-highlighted code (pink 'const', blue 'app', purple 'pipe', white lines). Edges stay slightly grainy for a moment, then the text resolves into a crisp, calm hold.

## How it's built
- three.js (r147) GPU points + GSAP; particles are seeded and flown to target positions sampled from code drawn on a canvas, so each frame is solved from time.
- Code is pre-tokenised with Shiki at author time and baked into window.__TOKENS, so changing the snippet means re-baking tokens, not just editing text.
- 8 s; no composition variables; particle behaviour is in the HTML.
- Needs WebGL; heavier than the DOM-based code blocks.

## Use it for
- Dramatic hook where code appears out of nothing in a dev-focused cold open
- Reveal of a one-liner or API call in a product launch
- Transition from a particle/space backdrop into a tutorial
- Title treatment for 'compiling'/'building' themed content

## Avoid when
- Long code blocks; particle-to-glyph quality drops on dense text
- Light backgrounds

## Pairs with
- SFX: static/granular noise rising into a whoosh, suck-in swoosh as particles converge, a soft impact thud when the text locks.
- Looks: code-shader-dissolve, code-3d-extrude, starfield.
