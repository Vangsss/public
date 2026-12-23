---
slug: carousel-text-circle-3
name: Text + Circle Carousel 3
category: Carousels / -
kind: block
install: npx hyperframes add carousel-text-circle-3
duration_s: 5.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [playful, editorial, punchy, clever]
energy: medium
pace: fast
tags: [text, headline, word-reveal, mask-reveal, circle, two-line, title, carousel, image-gallery, photo-cards, gsap, album-covers, montage, showcase]
---
## Look
Pale grey stage with centred bold black Inter text 'Carousels are so in' revealed word by word through a mask while a bold big ring of overlapping large covers sweeping through from the left converges from off-frame, threads the line and collapses to the middle. It then hard-cuts to the second line 'so we made them in hf', which arrives at about 1.4x speed and sits alone on the stage for a calm hold.

## How it's built
- DOM + GSAP only (no WebGL): image cards are absolutely positioned elements whose position, scale and z-order are solved from seek time (circle carousel combined with a word-by-word mask-reveal headline; line 1 plays for ~3 s, hard cut to line 2 (partA/partB clips)).
- Variables: image1..image12 (default placeholders are a set of album-cover images in assets/carousel-im*), speed=1, background=#EDEDEF. Plus line1='Carousels are so in' and line2='so we made them in hf'.
- 5 s at 1920x1080 on a pale grey #EDEDEF stage; font Inter. Fast-slow-fast swings come from power3.out eased segments with a linear base.
- You must supply your own images (square-ish crops work best); the demo covers are third-party artwork and must be replaced before publishing.

## Use it for
- Two-beat headline with image proof: 'claim' line then 'punchline' line
- Intro for a roundup/listicle video where pictures swirl behind the title
- Brand statement or tagline card with product imagery
- Announcement title for a collection or catalogue drop

## Avoid when
- Long headlines; the mask reveal reads word by word and the ring covers some letters
- Videos that need to see the images clearly

## Pairs with
- SFX: typewriter/pop tick per word, whoosh as the ring converges, thump when it collapses, snappy hit on the hard cut to line 2.
- Looks: carousel-circle-3; mk-placeholder-grid; glass-hero.
