---
slug: mk-clone-wall-transition
name: Text Clone Wall Transition
category: Transitions / CSS Transitions
kind: block
install: npx hyperframes add mk-clone-wall-transition
duration_s: 2.4
aspect: 16:9 1920x1080
tech: [gsap]
mood: [graphic, bold, trendy, editorial, high-contrast]
energy: high
pace: fast
tags: [transition, text-wall, typography, difference-blend, overlay, tiled, hard-cut, invert, brand-transition]
---
## Look
A gradient card (white to magenta to mint) expands to fill the frame, then shrinks into a wall of repeated 'HyperFrames' text. The wall inverts via difference blending (white to black to grey) and clears again. In the sheet the card is full-frame, then shrinking over a black-on-white word grid, then the wall inverted and fading.

## How it's built
- DOM + GSAP, 2.4 s, overlay block spanning the host's hard cut; mix-blend-mode: difference on the wall.
- Rows of repeated text run beyond the canvas and sit beneath the card; swap the word for your channel/brand name in the HTML.
- Palette #1d1d1f / #ffffff / #ff7ac8 / #45d6c8 / #fdfbfd.
- Overlay model: place it so the cover is fully on screen at the cut.

## Use it for
- Brand-name transition between two sections of a YouTube video.
- Fashion or product reel: typographic wipe between looks.
- Section break in a trendy social ad.
- Intro-to-main transition with your channel name repeated.

## Avoid when
- Calm or documentary tones.
- When you cannot spare ~2.4 s for the transition.

## Pairs with
- SFX: Whoosh or zip as the card sweeps; Stinger hit at full cover; Reverse swell while the wall inverts and clears.
- Looks: hw-scribble-transition, transitions-push
