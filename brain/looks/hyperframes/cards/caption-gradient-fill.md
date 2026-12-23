---
slug: caption-gradient-fill
name: Gradient Fill
category: Text & captions / Captions
kind: component
install: npx hyperframes add caption-gradient-fill
duration_s: 8.0
aspect: 16:9 1920x1080
tech: [canvas, gsap]
mood: [vibrant, playful, modern, colourful]
energy: medium
pace: fast
tags: [captions, gradient, elastic, bounce, montserrat, pink, orange, social]
---
## Look
Bold white Montserrat sentence-case captions on near-black with emphasis words (video, frame, HTML, drop, becomes) filled by an orange-to-pink-to-magenta gradient that varies word to word. Words enter with an elastic bounce. Black background, white text, gradient pops in #fe9f1b, #f76e49, #ff2063, #fd56cb, #ef7aff.

## How it's built
- DOM + GSAP with canvas flag; 8 s at 1920x1080; font Montserrat.
- No variables; Captions are driven by a WORDS array of {text, start, end} in seconds in the source (sample script ends around 8 s); replace it with your transcript timings.
- Gradient uses background-clip: text with five stops; entrance uses elastic ease.
- Easy to swap gradient stops to match a brand.

## Use it for
- Brand-coloured captions for Shorts, Reels and TikTok.
- Lifestyle, beauty or creator videos.
- Product explainer with emphasised keywords.
- Lyric-like captions with bright colour.

## Avoid when
- Corporate or serious tone.
- Backgrounds that are busy or bright; gradient may clash.

## Pairs with
- SFX: bouncy boing/pop on each elastic entrance, light shimmer on emphasis words.
- Looks: caption-emoji-pop, caption-neon-glow, caption-pill-karaoke
