---
slug: carousel-circle-1
name: Circle Carousel 1
category: Carousels / -
kind: block
install: npx hyperframes add carousel-circle-1
duration_s: 6.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [playful, busy, rhythmic, music-y]
energy: medium
pace: medium
tags: [circle, ring, wheel, depth-size, carousel, image-gallery, photo-cards, gsap, album-covers, montage, showcase]
---
## Look
Pale grey stage with image cards riding a circle: a loose ring of small covers that grows from tiny at the top to larger at the bottom-right; the lower arc is dense and the upper arc sparse, with a red highlighted card travelling round. Cards scale by their depth angle, so the near side is large and the far side small, and the wheel swings in quick-slow-quick bursts rather than a constant spin. Style 1 variant: sparse ring, strongest size gradient.

## How it's built
- DOM + GSAP only (no WebGL): image cards are absolutely positioned elements whose position, scale and z-order are solved from seek time (circle layout with a size gradient by depth angle; sweeps are fast-slow-fast swings).
- Variables: image1..image12 (default placeholders are a set of album-cover images in assets/carousel-im*), speed=1, background=#EDEDEF.
- 6 s at 1920x1080 on a pale grey #EDEDEF stage; font Inter. Fast-slow-fast swings come from power3.out eased segments with a linear base.
- You must supply your own images (square-ish crops work best); the demo covers are third-party artwork and must be replaced before publishing.

## Use it for
- Montage of thumbnails, covers or screenshots between sections of a YouTube video
- Product gallery or portfolio reel that shows many items in 6 s
- Music playlist, album or episode roundup with covers as cards
- Instagram/Reels-style photo-dump intro with many small stills

## Avoid when
- Videos that need to show one or two images clearly; many tiny cards are hard to read
- Dark-theme videos unless you change the background variable

## Pairs with
- SFX: soft whoosh at each swing start, light paper-slide or flick sounds on card passes, thump/ping as each swing settles, optional beat-matched hits.
- Looks: other carousel-circle-N variants; carousel-text-circle-1 (same ring with text); mk-placeholder-grid after it.
