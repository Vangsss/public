---
slug: hw-frame
name: Sketched Frame
category: Blocks / -
kind: block
install: npx hyperframes add hw-frame
duration_s: 8.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [handmade, casual, friendly, cozy]
energy: low
pace: medium
tags: [frame, photo, handwritten, doodle, caption, scrapbook, vlog, caveat]
---
## Look
Charcoal board with a hand-drawn white-ink rectangle that draws on, filling with a deep forest-green placeholder labelled 'photo'. Small amber corner ticks and a handwritten caption 'our trip!' (Caveat) fade in below; the whole unit tilts slightly and 'boils' like frame-by-frame hand drawing.

## How it's built
- DOM + SVG + GSAP (power2 eases), with a wobble/boil effect for the hand-drawn look; font Caveat.
- Media sits inside the block as an image; for live footage keep the video in the host composition and overlay only the frame.
- 8 s total; colours #1b1a1e charcoal, #35604a green, #ffb020 amber accent; text 'photo' / 'our trip!' editable in HTML.
- No exposed variables.

## Use it for
- Photo-dump or travel-vlog frame around a still image
- Polaroid-style callout for a memory or achievement in a creator story
- Hand-drawn border around screen recordings in a casual tutorial
- Chapter caption card ('our trip!') in a family or lifestyle vlog

## Avoid when
- Slick corporate or premium pieces
- Live video inside the frame without extra compositing

## Pairs with
- SFX: pencil/marker scribble as the border draws on, soft paper pop on the photo fill, tiny pen ticks on the corner doodles, gentle handwritten text scratch.
- Looks: hw-pipeline, hw-text-cloud (same doodle family).
