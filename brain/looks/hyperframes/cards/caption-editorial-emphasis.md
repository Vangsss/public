---
slug: caption-editorial-emphasis
name: Editorial Emphasis
category: Text & captions / Captions
kind: component
install: npx hyperframes add caption-editorial-emphasis
duration_s: 8.0
aspect: 16:9 1920x1080
tech: [canvas, gsap]
mood: [editorial, elegant, refined, magazine]
energy: low
pace: medium
tags: [captions, serif, sans, size-contrast, italic, emphasis, playfair, editorial]
---
## Look
Left-aligned, regular white Inter captions on black that suddenly switch to a large cream Playfair Display italic for emphasis words ('frame.', 'HTML') in a warm off-white (#f5f0d0) with a tiny dot flourish. Normal words sit small; emphasis words drop in bigger on a second line. Black with cream and white.

## How it's built
- DOM + GSAP with canvas flag; 8 s at 1920x1080.
- No variables; Captions are driven by a WORDS array of {text, start, end} in seconds in the source (sample script ends around 8 s); replace it with your transcript timings.
- Fonts: Inter (body) and Playfair Display (emphasis); colour #f5f0d0.
- Dual-font system gives dramatic size contrast.

## Use it for
- Interview or documentary captions with editorial flavour.
- Brand film or luxury product voiceover.
- Quote-driven essays or video essays.
- Spoken-word or poetry videos.

## Avoid when
- Fast, meme-style or high-energy shorts.
- Small phone screens at the default size, scale up.

## Pairs with
- SFX: soft paper or page-turn tick on emphasis words, subtle swell under the large word; leave speech clear.
- Looks: caption-weight-shift, mk-callout-highlight, caption-camera-follow
