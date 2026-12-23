---
slug: glass-shard-title
name: Glass Shard Title
category: 3D / 3D motion
kind: block
install: npx hyperframes add glass-shard-title
duration_s: 12.2
aspect: 16:9 1920x1080
tech: [canvas, gsap, webgl]
mood: [futuristic, glossy, premium, dreamy]
energy: medium
pace: medium
tags: [title, glass, shards, fog, pink, webgl, 3d, glassmorphism]
---
## Look
Black stage; faceted glass shards fly in from the middle of the frame through a haze of pink and green refraction, tile together into a slab and carry the white sans headline 'Designed in glass'. After a hold the shards peel away and fly towards the camera as large pastel-pink glassy chunks that wipe the title off to black.

## How it's built
- Canvas WebGL scene with GSAP driving the timeline; glass material with colored dispersion, shards built from a tiled shape set.
- Variables: headline='Designed in glass', tileCount=8, roundness=0.4, bevel=0.35, meshSmooth=0.6, flyInTime=2.3 s, flyOutTime=2.4 s, stagger=0.27.
- Font Geist; ~12 s total, roughly 2.3 s in, long hold, 2.4 s out.
- Uses a texture (png) for the type; keep headlines to a few words.

## Use it for
- Product-name or feature title in a design-tool or app launch video
- Keynote-style section title for a premium tech review
- Intro title for a fashion / beauty or glassmorphism-themed brand piece
- Transition-out where shards wipe to black into the next scene

## Avoid when
- Footage-heavy edits needing a transparent overlay; it paints its own black background
- Long headlines because the shard tiles limit the text width

## Pairs with
- SFX: glass chime/tinkle on shard landing (~1.5-2.5 s), airy whoosh on fly-in, soft sub-hum under the hold, glass swish and thud when chunks fly past camera (~8-10 s).
- Looks: follows aurora/blob ambient backdrops; precedes frost-sequence-camera-orbit or logo-outro.
