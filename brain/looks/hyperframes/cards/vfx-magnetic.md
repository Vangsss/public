---
slug: vfx-magnetic
name: Magnetic
category: Surfaces / HTML-in-Canvas
kind: block
install: npx hyperframes add vfx-magnetic
duration_s: 15.0
aspect: 16:9 1920x1080
tech: [canvas, gsap, webgl]
mood: [minimal, techy, dark, experimental]
energy: low
pace: slow
tags: [magnetic, cursor, shader, distortion, chromatic-aberration, webgl, typography, demo]
---
## Look
A pure black frame with a small glowing cyan dot (the 'cursor') that drifts across the screen and a single line of tiny white caption text at the bottom that changes between beats ('A magnetic shader warps every pixel toward the cursor', 'Chromatic aberration splits RGB channels at the distortion site'). In the samples the distortion is hard to see because the scene is nearly empty; the effect is meant to warp whatever DOM content sits beneath the dot.

## How it's built
- WebGL shader over a canvas, HTML-in-Canvas as the texture; 15 s at 1920x1080.
- No variables; edit the scene content, captions and the cursor path in the 17 KB source.
- Magnetic warp strength and chromatic split live in shader uniforms.
- The demo is sparse; give it text or UI to warp to show the effect.

## Use it for
- Showing a cursor tugging on page content in a creative-coding or UI demo.
- Experimental title where letters bend toward a moving point.
- Interactive-looking hover effect for a portfolio reel.
- Tech explainer on HTML-in-Canvas.

## Avoid when
- Anywhere you need clear, static, readable text.
- Low-power render setups; needs WebGL.

## Pairs with
- SFX: subtle electric hum following the dot, quiet glitchy chromatic crackle at distortion, soft tick/blip at caption changes.
- Looks: vfx-text-cursor, filmed-screen, rack-focus
