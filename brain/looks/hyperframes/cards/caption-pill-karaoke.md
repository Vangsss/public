---
slug: caption-pill-karaoke
name: Pill Karaoke
category: Text & captions / Captions
kind: component
install: npx hyperframes add caption-pill-karaoke
duration_s: 8.0
aspect: 16:9 1920x1080
tech: [canvas, gsap]
mood: [clean, minimal, friendly, modern]
energy: medium
pace: medium
tags: [captions, pill, karaoke, poppins, rounded-box, grey-pill, subtitles, word-highlight]
---
## Look
A soft grey rounded pill (#e7e5e7) hugs the caption text low on black, with lowercase Poppins bold words in near-black for spoken words and light grey for upcoming words, so words darken as they are said. The pill resizes to fit each phrase. Black frame, light grey pill, dark grey text.

## How it's built
- DOM + GSAP with canvas flag; 8 s at 1920x1080; font Poppins.
- No variables; Captions are driven by a WORDS array of {text, start, end} in seconds in the source (sample script ends around 8 s); replace it with your transcript timings.
- Pill container animates its width to fit each phrase; karaoke highlight via colour transitions per word.
- Colours #a6a6a6, #e7e5e7, #1C1E1D.

## Use it for
- Clean subtitles for tutorial or talking-head videos.
- Reels/Shorts captions with a pill backing for legibility on any footage.
- Podcast clips with word-by-word read.
- Brand-neutral karaoke style.

## Avoid when
- Very loud or meme-style content.
- Footage already busy with lower thirds.

## Pairs with
- SFX: tiny soft tick on each word at most; keep silent under speech.
- Looks: caption-highlight, caption-clip-wipe, caption-weight-shift
