---
slug: caption-kinetic-slam
name: Kinetic Slam
category: Text & captions / Captions
kind: component
install: npx hyperframes add caption-kinetic-slam
duration_s: 8.0
aspect: 16:9 1920x1080
tech: [canvas, gsap]
mood: [loud, bold, impactful, trailer]
energy: high
pace: fast
tags: [captions, single-word, slam, anton, full-screen, trailer, kinetic, impact]
---
## Look
One huge Anton word at a time fills the middle of a black frame (VIDEO, FRAME., HTML in yellow, VIDEO., AND, BECOMES), slamming in from alternating directions with some speed blur and ghosting during entrance. Mostly white with yellow for emphasis. Black, white, #FFD700.

## How it's built
- DOM + GSAP with canvas flag; 8 s at 1920x1080; font Anton.
- No variables; Captions are driven by a WORDS array of {text, start, end} in seconds in the source (sample script ends around 8 s); replace it with your transcript timings.
- Alternating entrance directions (left, right, top, bottom) with a blurred ghost during the slam.
- Single-word display; the words fit to a large size.

## Use it for
- Hook lines in the first 2 seconds of a Short.
- Trailer-style statement sequence.
- Rhythmic lyric or rap word-by-word video.
- Dramatic voice-over over footage.

## Avoid when
- Long sentences; one-word-at-a-time reading is tiring.
- Calm, educational content.

## Pairs with
- SFX: hard impact thud and whoosh on every slam, sub-boom on the yellow key word, rising riser leading into the sequence.
- Looks: caption-camera-follow, caption-highlight, editorial-flash-overlay
