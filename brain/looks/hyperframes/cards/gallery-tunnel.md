---
slug: gallery-tunnel
name: Gallery Tunnel
category: Showcases / -
kind: block
install: npx hyperframes add gallery-tunnel
duration_s: 12.0
aspect: 16:9 1920x1080
tech: [canvas, gsap, three, webgl]
mood: [bold, energetic, colorful, graphic]
energy: high
pace: fast
tags: [tunnel, three-js, webgl, corridor, colour-blocks, images, vanishing-point, transition]
---
## Look
An infinite square corridor seen straight down, with a black grid receding to a vanishing point. Walls, floor and ceiling are tiled with flat saturated slabs in orange, purple, red, blue, green and yellow that swell toward the camera and rush past while the far end fades to fog. With images supplied, they replace some slabs. Very vivid, graphic, constant forward motion.

## How it's built
- three.js WebGL on canvas with GSAP; 12 s at 1920x1080.
- Variables: images (list), imageMix (0.5), speed (3), palette (#FF6A00,#AB54F7,#EA3737,#0072E3,#00AA3C,...), grid (2), fill (0.5).
- Pass your own images for a gallery-style tunnel; defaults are pure colour tiles.
- Needs WebGL at render time.

## Use it for
- Montage opener or hype intro for a portfolio or channel trailer.
- Transition into a gallery of work or thumbnails.
- Music-video style fast visuals for a beat drop.
- Event or launch promo flying through brand imagery.

## Avoid when
- Subjects that need to stay readable; fast movement blurs detail.
- Subtle, premium brand tones unless the palette is changed.

## Pairs with
- SFX: rising riser into the tunnel, whoosh-by passes, bass pulses synced to speed, impact hit on exit.
- Looks: vfx-portal, editorial-flash-overlay, camera-dolly-zoom
