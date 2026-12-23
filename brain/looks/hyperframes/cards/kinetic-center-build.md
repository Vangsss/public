---
slug: kinetic-center-build
name: Kinetic Center Build
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add kinetic-center-build
duration_s: 2
aspect: fits host (component; preview shown 16:9)
tech: [canvas, gsap]
mood: [modern, clean, smooth, minimal, snappy]
energy: medium
pace: fast
tags: [kinetic-type, word-push, centered, build, text, canvas, headline, stagger, push-left]
---
## Look
Dark grey grotesque text on white; words enter one at a time from the right and shove the growing phrase left, finishing as a centered line ('Words push left.'). Each word arrives with a slight blur that sharpens, then everything settles.

## How it's built
- Canvas + GSAP, 2 s at 30 fps, uses CustomEase (M0,0 C0.2,0.8 0.2,1 1,1) and a blur variable on arrival.
- Variables: text ('Words push left.'), font_size 72, entry_offset 88, color #171717, font_weight 600 (500-800).
- Font follows --font-display (Geist) with system fallback.
- Short phrases only; the layout recentres on every word.

## Use it for
- Quick hook line in a short: three to five words building up.
- Tagline reveal at the end of a product video.
- Subtitle-style statement synced to speech where each word lands on a syllable.
- Lower-energy alternative to a headline slam on a light background.

## Avoid when
- Long sentences; the push gets cramped.
- Dark scenes unless you change the colour.

## Pairs with
- SFX: Soft whoosh per word pushed; Quiet tick or click on each landing; Light riser into the final word.
- Looks: per-word-rise, kinetic-type-swap
