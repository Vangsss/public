---
slug: caption-emoji-pop
name: Emoji Pop
category: Text & captions / Captions
kind: component
install: npx hyperframes add caption-emoji-pop
duration_s: 8.0
aspect: 16:9 1920x1080
tech: [canvas, gsap]
mood: [playful, social, punchy, fun]
energy: high
pace: fast
tags: [captions, emoji, stroked-text, squeeze, tiktok, pop, gabarito, coloured-words]
---
## Look
Small bold white caps text centred low on black with a single emoji popping above each phrase (a slate, a green square, a laptop, sparkles...). Emphasis words switch colour (cyan, red, pink), text has a black stroke and enters with a horizontal squeeze. Text is fairly small in frame. White with cyan, red, pink accents.

## How it's built
- DOM + GSAP with canvas flag; 8 s at 1920x1080; fonts Gabarito and Apple Color Emoji.
- No variables; Captions are driven by a WORDS array of {text, start, end} in seconds in the source (sample script ends around 8 s); replace it with your transcript timings. Each phrase also carries an emoji field.
- Palette in source: #FF76FF, #FF0002, #B2F7FF.
- Emoji renders as a system font; on non-Apple renders it may differ.

## Use it for
- TikTok/Reels captions with expressive emoji.
- Gen-Z or lifestyle voiceover videos.
- Kids or entertainment content.
- Listicle shorts with emoji illustrating each point.

## Avoid when
- Serious corporate or news-style videos.
- Renderers lacking colour emoji fonts.

## Pairs with
- SFX: pop or bubble sound per emoji arrival, tiny pitched blips on emphasis words.
- Looks: caption-pill-karaoke, caption-highlight, caption-gradient-fill
