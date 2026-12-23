---
slug: caption-highlight
name: Highlight
category: Text & captions / Captions
kind: component
install: npx hyperframes add caption-highlight
duration_s: 8.0
aspect: 16:9 1920x1080
tech: [canvas, gsap]
mood: [punchy, social, bold, tiktok]
energy: high
pace: fast
tags: [captions, highlight, red-box, tiktok, karaoke, word-sweep, montserrat, background-sweep]
---
## Look
White Montserrat caps on black with a hot red-crimson rounded box sweeping behind the active word as it is spoken ('GREAT', 'VIDEO', 'FRAME.', 'HTML', 'BECOMES'). Non-active words stay plain white or dim. Black with #ff1745 red box. Classic TikTok-style karaoke subtitles.

## How it's built
- DOM + GSAP with canvas flag; 8 s at 1920x1080; font Montserrat.
- No variables; Captions are driven by a WORDS array of {text, start, end} in seconds in the source (sample script ends around 8 s); replace it with your transcript timings.
- Red box (#ff1745 with #df1238 shade) sweeps from left to right behind the active word.
- Groups are split by RAW_GROUPS in the source, easy to reflow.

## Use it for
- Short-form video subtitles (TikTok, Reels, Shorts).
- Podcast or interview clips repurposed vertically.
- Educational explainers where emphasis follows speech.
- Ad voiceovers with strong word emphasis.

## Avoid when
- Premium or minimal brand looks.
- Light backgrounds without checking contrast.

## Pairs with
- SFX: tiny tick or pop as the box lands on each word (optional); leave speech clear.
- Looks: caption-pill-karaoke, caption-clip-wipe, caption-kinetic-slam
