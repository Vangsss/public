---
slug: vfx-liquid-glass
name: Liquid Glass
category: Surfaces / HTML-in-Canvas
kind: block
install: npx hyperframes add vfx-liquid-glass
duration_s: 20.0
aspect: 16:9 1920x1080
tech: [canvas, gsap, three, webgl]
mood: [sleek, cinematic, premium, glossy]
energy: medium
pace: medium
tags: [liquid-glass, glass, refraction, voronoi, three-js, headline, shader, dark]
---
## Look
A dark room-like scene with a wall of dark hex/voronoi tiles that sit as slabs with glowing cyan edges. A big headline 'Ship videos 10x faster' sits behind several translucent glass shards that drift and refract the text, while small white highlights catch on the slabs. Stats (47x, 12.4K, 2.4M) sit below. Muted purple-brown tiles, cyan rim light, white text.

## How it's built
- three.js WebGL with refraction shaders; Inter; 20 s at 1920x1080 (the longest of the VFX blocks).
- No variables; edit headline, stats, glass shard motion and tile layout in the 28 KB source.
- Glass shards refract the live DOM texture, so the text distorts as they pass.
- Needs WebGL at render time.

## Use it for
- Cinematic headline reveal for a SaaS or dev-tool trailer.
- Hero section for a launch keynote-style video.
- Abstract glass wall as a title background.
- Showcasing stats under a stylised headline.

## Avoid when
- Short formats; the full piece is 20 s.
- Bright, friendly brands.

## Pairs with
- SFX: glass chime/ting as shards pass, deep sub whoosh, soft crackle/tinkle on collisions, low cinematic drone under.
- Looks: vfx-shatter, liquid-glass-widgets, gallery-tunnel
