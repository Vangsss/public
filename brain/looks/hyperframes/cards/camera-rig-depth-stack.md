---
slug: camera-rig-depth-stack
name: Camera Rig Depth Stack
category: Motion & effects / Effects
kind: component
install: npx hyperframes add camera-rig-depth-stack
duration_s: n/a
aspect: fits host
tech: []
mood: [modern, glossy, soft, product]
energy: low
pace: medium
tags: [3d-card, depth, parallax, stack, tilt, title-card, gradient, rig]
---
## Look
A rounded dark indigo-navy card on an off-white page. A lighter lavender-to-white glossy card tilts into view in 3D perspective on top, carrying the title 'Camera Rig Depth Stack' and a one-line caption, with a slight skew that shifts as the camera drifts. After the entrance the stack settles with a gentle parallax/depth shift. Navy, violet and light grey.

## How it's built
- Plain HTML/CSS (no tech tag) designed to be driven by a paused GSAP timeline; advanced primitive - MotionPath examples need GSAP MotionPathPlugin and a Three.js variant exposes a render(progress) adapter.
- Variables: none declared; edit card copy directly.
- Everything is seekable - never use a free-running requestAnimationFrame loop.
- Duration n/a (host defines it).

## Use it for
- Title or product card with a hint of 3D depth
- Intro or lower-third plate for a tech video
- Background layer in a layered 3D stack scene
- Foundation for building a bespoke camera-rig sequence

## Avoid when
- Needs the extra setup (plugins) for the advanced variants
- Flat/minimal designs

## Pairs with
- SFX: soft whoosh as the front card tilts in, subtle thud when it settles, airy shimmer on the parallax drift.
- Looks: device-frame-stage, parallax-device-dive, push-in
