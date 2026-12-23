---
slug: spiral-galaxy
name: Spiral Galaxy
category: Blocks / -
kind: block
install: npx hyperframes add spiral-galaxy
duration_s: 10.0
aspect: 16:9 1920x1080
tech: [canvas, gsap, three, webgl]
mood: [cosmic, epic, cinematic, calm]
energy: low
pace: slow
tags: [galaxy, stars, space, three-js, particles, dark, purple, hero]
---
## Look
A tilted spiral galaxy on near-black: a blazing white-cream core with pink-peach stars, arms in violet and blue sweeping out and winding up over the shot (inner stars orbit faster than outer ones). Tens of thousands of tiny additive points give it a grainy, glittering texture.

## How it's built
- three.js WebGL with GSAP; 20,000 additive GPU point sprites seeded once and solved directly from time, so any frame renders independently.
- Variables: stars=20000, arms=3, rate=0.25, glow=1.9, size=10, core=#ffa575, rim=#311599.
- 10 s; differential rotation means arms visibly wind up rather than spinning rigidly.
- Needs WebGL; reduce stars if render is slow.

## Use it for
- Space or astronomy video establishing shot
- Epic title backdrop for sci-fi or fantasy channels
- Background for a 'big idea' monologue or a quote card
- Zoom-out transition plate between topic sections

## Avoid when
- Casual bright content
- Needs for a perfectly centred view; it is tilted

## Pairs with
- SFX: deep cosmic drone, slow sub swell, distant shimmer chimes, riser to the title; avoid sharp hits.
- Looks: starfield, nebula, aurora.
