---
slug: three-orbiting-cards
name: Three Orbiting Cards
category: Motion & effects / Motion Primitives
kind: component
install: npx hyperframes add three-orbiting-cards
duration_s: n/a
aspect: fits host
tech: [canvas, three, webgl]
mood: [dimensional, techy, showy]
energy: high
pace: medium
tags: [three-js, 3d, orbit, cards, webgl, ring, rotation, hero]
---
## Look
Inside a rounded dark panel, blue and violet flat square cards form a ring that rotates in 3D, tipping edge-on and back so the ring squashes and flips; the title "Three Orbiting Cards" and a caption sit bottom left. Colour palette is bright blue and lilac against navy-black.

## How it's built
- Three.js scene (canvas/WebGL) driven by a paused GSAP timeline for deterministic seeking.
- No variables declared; edit card count, radius, colours and textures in source.
- Cards accept textures, so swap in thumbnails or screenshots.
- No fixed duration.

## Use it for
- 3D carousel of video thumbnails or app screens.
- Hero shot for a "ecosystem" or "many integrations" claim.
- Portfolio showreel centrepiece.
- Abstract motion background for tech titles.

## Avoid when
- Lightweight renders; WebGL adds render cost.

## Pairs with
- SFX: Rotating whoosh sweeps, low drone, glassy ticks as cards pass the camera.
- Looks: multi-device-splay, locked-nucleus-orbit
