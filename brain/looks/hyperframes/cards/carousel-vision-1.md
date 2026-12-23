---
slug: carousel-vision-1
name: Vision Carousel 1
category: Carousels / -
kind: block
install: npx hyperframes add carousel-vision-1
duration_s: 6.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [premium, spatial, clean, modern]
energy: low
pace: medium
tags: [vision, row, tilted-cards, 3d-camera, gallery, apple-style, carousel, image-gallery, photo-cards, gsap, album-covers, montage, showcase]
---
## Look
Pale grey stage with a row of large image cards tilted in 3D under a camera, each turning towards the centre: a slim row of large cards with the 'Little Feat' hero card centred, flanked by tilted portraits, that swaps to a 2x2 grid-wall of covers mid-clip. Cards shift between a hero focus and a wall of tiles; the camera moves are slower and calmer than the circle or orbit styles.

## How it's built
- DOM + GSAP only (no WebGL): image cards are absolutely positioned elements whose position, scale and z-order are solved from seek time (row/ring of large cards with 3D camera perspective, each card turning toward the centre).
- Variables: image1..image12 (default placeholders are a set of album-cover images in assets/carousel-im*), speed=1, background=#EDEDEF.
- 6 s at 1920x1080 on a pale grey #EDEDEF stage; font Inter. Fast-slow-fast swings come from power3.out eased segments with a linear base.
- You must supply your own images (square-ish crops work best); the demo covers are third-party artwork and must be replaced before publishing.

## Use it for
- Showcasing a few hero pictures at a time in a product or app walkthrough
- Gallery slide for a portfolio, real-estate or travel video
- Album, release or episode lineup in a premium style
- Calm gallery interlude under a voiceover

## Avoid when
- Very high-energy edits; the motion is composed and slow
- Needs for 24 images (this style has 12 slots)

## Pairs with
- SFX: soft glide or slide whoosh as the row shifts, light card flick, gentle thud as the hero card centres, subtle ambient bed.
- Looks: carousel-orbit-1, cuboid-carousel, mk-placeholder-grid.
