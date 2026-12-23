---
slug: caption-weight-shift
name: Weight Shift
category: Text & captions / Captions
kind: component
install: npx hyperframes add caption-weight-shift
duration_s: 8.0
aspect: 16:9 1920x1080
tech: [canvas, gsap]
mood: [elegant, minimal, refined, modern]
energy: low
pace: slow
tags: [captions, font-weight, montserrat, minimal, two-line, elegant, subtitles, white]
---
## Look
Small white Montserrat captions centred low on black in two lines: light-weight words on one line and bold words on the next (every great / video starts), with weights shifting between light and bold as lines change. Very small and quiet; no colour. Black, white.

## How it's built
- DOM + GSAP with canvas flag; 8 s at 1920x1080; font Montserrat.
- No variables; Captions are driven by a WORDS array of {text, start, end} in seconds in the source (sample script ends around 8 s); replace it with your transcript timings.
- Variable-weight transition between thin and bold on each line; fonts must support the weight range.
- Pure white (#ffffff) text, no effects.

## Use it for
- Elegant subtitles for interviews, brand films and documentaries.
- Minimal captions where the footage is the hero.
- Voiceover-led product videos.
- Quote or poetry overlays.

## Avoid when
- High-energy short-form content.
- Large screens where small text is hard to read; scale up.

## Pairs with
- SFX: no SFX needed; maybe a very quiet tick on weight shift or a subtle breath of air.
- Looks: caption-editorial-emphasis, caption-pill-karaoke, mk-callout-highlight
