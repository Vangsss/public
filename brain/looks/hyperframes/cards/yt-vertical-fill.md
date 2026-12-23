---
slug: yt-vertical-fill
name: Vertical Media Filler
category: Blocks / -
kind: block
install: npx hyperframes add yt-vertical-fill
duration_s: 8.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [practical, clean, utility, modern]
energy: low
pace: slow
tags: [vertical, 9:16, fill, blurred-background, reframe, shorts, utility, ken-burns]
---
## Look
A cyan-to-violet gradient stand-in portrait panel ('9:16') sits in the middle of a widescreen frame, with a darker blue-green blurred gradient filling the sides. A slow Ken Burns drift and slight contrast lift are applied, and the panel fades up from soft to crisp at the start.

## How it's built
- DOM + GSAP (power2/power3 out), seek-based Ken Burns.
- In-file CONFIG: src (portrait image path; null = demo gradient), mode 'scale' | 'mirror' | 'copy' for the side fill, fgContrast=1.06, fgBrightness=1.03, fgSaturation=1.08, grid on/off, kenBurns on/off, animationIn/Out.
- 8 s; images only inside the block. For live portrait video, keep the video in the host composition and reproduce the same fill styling.
- The classic 'blurred backdrop' trick for putting vertical clips into a 16:9 timeline.

## Use it for
- Placing vertical phone footage inside a 16:9 YouTube video
- Reusing a Short or Reel in a widescreen recap
- Portrait screenshot or phone screen demo inside a landscape tutorial
- Image slideshow with portrait photos without black bars

## Avoid when
- When you can reframe the source to 16:9 instead
- Live footage inside the block (it only handles images)

## Pairs with
- SFX: light whoosh or pop as the panel appears if used as a segment, otherwise none; the clip's own audio carries it.
- Looks: mk-placeholder-grid, hw-frame, mk-background.
