---
slug: camera-dolly-zoom
name: Dolly Zoom (Vertigo Shot)
category: Showcases / -
kind: block
install: npx hyperframes add camera-dolly-zoom
duration_s: 4.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [cinematic, dramatic, tense, bold]
energy: high
pace: medium
tags: [dolly-zoom, vertigo, camera, 3d-perspective, css-3d, cinematic, reveal, tension]
---
## Look
A flat figure (gold head and body on a pale blue card) stays the same size in the centre of a deep navy frame while concentric lavender rectangles behind it expand outward, stretching the background in a classic vertigo effect. A small mono caption reads 'DOLLY ZOOM - D x TAN(FOV/2) = CONST'. The subject holds still as the room breathes around it. Navy, gold, periwinkle.

## How it's built
- DOM + GSAP with CSS 3D: perspective is the focal length and is re-solved every frame from dolly distance so subject scale stays constant.
- Variables: direction ('out'), strength (2), subjectDistance (1400), easing ('power2.inOut').
- Default 4 s at 1920x1080; no assets, fonts or libraries beyond GSAP.
- The demo scene (figure plus nested frames) is placeholder; replace with your own layers.

## Use it for
- Dramatic realisation/shock moment in a story or reaction video.
- Title or logo reveal where the background pushes back.
- Horror or thriller style parody shots.
- Transition emphasising a key sentence in a documentary-style edit.

## Avoid when
- Calm, informational pieces where the distortion is distracting.
- Complex footage; it is built for layered flat art.

## Pairs with
- SFX: low rising drone or riser into the move, a sharp sub-bass hit or impact at the peak, warped whoosh through the push.
- Looks: vfx-anamorphic-flare, rack-focus, gallery-tunnel
