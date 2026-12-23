---
slug: hw-write-title
name: Handwritten Write-On Title
category: Text & captions / Typography & Text
kind: block
install: npx hyperframes add hw-write-title
duration_s: 6
aspect: 16:9 1920x1080
tech: [gsap]
mood: [handwritten, delicate, artisan, calm, personal]
energy: low
pace: slow
tags: [handwriting, write-on, pen-stroke, caveat, title, stroke-order, squiggle, boil, signature]
---
## Look
A true write-on: pale handwriting ('write it on') is traced stroke by stroke on a white field, with the pen moving fast on straights and slowing into curves, and an orange squiggle underline drawn at the end. In the sheet the type is very pale cream on white so it is barely visible, and the underline is the clearest element.

## How it's built
- DOM + GSAP, 6 s block; revealed by baked per-glyph centerline strokes in real stroke order with a curvature-adaptive pen-velocity ease and pen lifts between strokes.
- Needs assets/baked/caveat-pen.js (baked stroke data for Caveat), loaded before the composition.
- Filled Caveat glyphs are masked by the strokes; optional squiggle underline; boil jitter.
- Palette #f4f2ec / #26241f / #ffb020: invert to light-on-dark for most videos.
- Gotcha: the baked data covers Caveat only; other fonts will not write on.

## Use it for
- Signature or name reveal at the end of a personal vlog.
- Handwritten chapter title on a dark scene, recolouring the text to white.
- Greeting or thank-you card at the end of a video.
- Craft or art channel intro where lettering is the brand.

## Avoid when
- Cases needing a different font.
- Light backgrounds without restyling; the default ink is pale.

## Pairs with
- SFX: Pen-on-paper scribble that follows pen velocity; Soft felt-tip tap at pen lifts; Faint paper room tone.
- Looks: hw-title, hw-path-text
