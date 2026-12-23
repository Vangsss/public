---
slug: carousel-path-5
name: Path Carousel 5
category: Carousels / -
kind: block
install: npx hyperframes add carousel-path-5
duration_s: 6.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [fluid, dynamic, playful, graphic]
energy: medium
pace: medium
tags: [path, bezier, s-curve, flow, conveyor, carousel, image-gallery, photo-cards, gsap, album-covers, montage, showcase]
---
## Look
Pale grey stage with image cards riding an open bezier path (S-curve): an S-curve from upper left to lower right with cards overlapping and tilted along the tangent. Cards scale with depth along the path, rotate to follow its tangent, and glide through in fast-slow-fast waves, so it reads as a conveyor belt of pictures.

## How it's built
- DOM + GSAP only (no WebGL): image cards are absolutely positioned elements whose position, scale and z-order are solved from seek time (cards travel along a bezier path (S-curve) with depth scaling and tangent rotation).
- Variables: image1..image24 (default placeholders are a set of album-cover images in assets/carousel-im*), speed=1, background=#EDEDEF.
- 6 s at 1920x1080 on a pale grey #EDEDEF stage; font Inter. Fast-slow-fast swings come from power3.out eased segments with a linear base.
- You must supply your own images (square-ish crops work best); the demo covers are third-party artwork and must be replaced before publishing.

## Use it for
- Timeline-like conveyor of product shots, screenshots or covers
- Scrolling 'gallery wall' transition between chapters
- Feature or portfolio parade under a voiceover
- Shorts-style reveal where pictures stream across the frame

## Avoid when
- Videos that need to show one or two images clearly; many tiny cards are hard to read
- Dark-theme videos unless you change the background variable

## Pairs with
- SFX: soft whoosh as the line sweeps through, subtle flutter/ruffle of cards, light thud when the wave slows (~middle), swish out.
- Looks: other carousel-path-N variants; carousel-circle-5; mk-placeholder-grid.
