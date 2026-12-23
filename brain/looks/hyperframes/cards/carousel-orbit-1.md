---
slug: carousel-orbit-1
name: Orbit Carousel 1
category: Carousels / -
kind: block
install: npx hyperframes add carousel-orbit-1
duration_s: 6.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [playful, dimensional, busy, energetic]
energy: medium
pace: medium
tags: [orbit, sphere, 3d, fibonacci, cloud, billboard, carousel, image-gallery, photo-cards, gsap, album-covers, montage, showcase]
---
## Look
Pale grey stage with 24 image cards on a spinning 3D Fibonacci sphere: a loose spherical cloud of 24 covers of very different sizes, with a few large ones near the camera and many tiny ones receding. Cards always face the camera (billboarded) and are sized by distance, so the cloud tumbles and cards swell as they swing past. Style 1 changes camera distance and framing.

## How it's built
- DOM + GSAP only (no WebGL): image cards are absolutely positioned elements whose position, scale and z-order are solved from seek time (cards placed on a Fibonacci sphere, rotated in 3D and billboarded; scale from camera distance).
- Variables: image1..image24 (default placeholders are a set of album-cover images in assets/carousel-im*), speed=1, background=#EDEDEF.
- 6 s at 1920x1080 on a pale grey #EDEDEF stage; font Inter. Fast-slow-fast swings come from power3.out eased segments with a linear base.
- You must supply your own images (square-ish crops work best); the demo covers are third-party artwork and must be replaced before publishing.

## Use it for
- Big 'everything we have' cloud of thumbnails or logos behind a title
- Social-proof wall: many customer photos, brand logos or creator avatars swirling
- Wrap-up of a playlist, back-catalogue or product line
- Dynamic intro of a podcast or channel with guest/episode covers

## Avoid when
- Videos that need to show one or two images clearly; many tiny cards are hard to read
- Dark-theme videos unless you change the background variable

## Pairs with
- SFX: airy whooshes as big cards swing close, soft whirr/spin bed, tiny pops as cards pass the camera, optional rising tone.
- Looks: other carousel-orbit-N variants; carousel-vision-1; cuboid-carousel.
