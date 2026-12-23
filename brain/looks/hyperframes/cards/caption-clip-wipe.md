---
slug: caption-clip-wipe
name: Clip Wipe
category: Text & captions / Captions
kind: component
install: npx hyperframes add caption-clip-wipe
duration_s: 8.0
aspect: 16:9 1920x1080
tech: [canvas, gsap]
mood: [clean, crisp, modern, subtle]
energy: medium
pace: fast
tags: [captions, clip-path, wipe, left-to-right, karaoke, word-reveal, poppins, lower-third-captions]
---
## Look
Bottom-centre single-line caps captions in Poppins bold that reveal left to right as a clip-path wipe, with words appearing in bright white and earlier words dimmed to grey; the emphasis word (HTML) turns yellow. Each phrase wipes in, holds, then clears. Black background, white/grey/yellow text.

## How it's built
- DOM + GSAP with clip-path; 8 s at 1920x1080 (canvas tag in tech list).
- No variables; Captions are driven by a WORDS array of {text, start, end} in seconds in the source (sample script ends around 8 s); replace it with your transcript timings.
- Font: Poppins.
- Highlight colours: #ffffff and #FFD700.

## Use it for
- Standard bottom captions for talking-head or tutorial videos.
- Word-synced lyric or quote text.
- Reels/Shorts subtitles with a clean wipe.
- Subtle emphasis on key terms in yellow.

## Avoid when
- Wanting animated, energetic captions; this is restrained.
- Large impact titles.

## Pairs with
- SFX: very light tick or swipe on each wipe; usually no SFX needed under speech.
- Looks: caption-highlight, caption-pill-karaoke, caption-weight-shift
