---
slug: caption-matrix-decode
name: Matrix Decode
category: Text & captions / Captions
kind: component
install: npx hyperframes add caption-matrix-decode
duration_s: 8.0
aspect: 16:9 1920x1080
tech: [canvas, gsap]
mood: [hacker, techy, retro, green]
energy: medium
pace: fast
tags: [captions, matrix, scramble, decode, green, space-grotesk, cyber, text-reveal]
---
## Look
Neon-green Space Grotesk text, low in the frame on pure black. Each word first appears as scrambled random characters (9NjFO, XOKf, RrmbD) that resolve into the real word, with the previous phrase fading to a dim green. Entire caption is one colour (#00ff41), looking like a terminal decoding a message. Black and green only.

## How it's built
- DOM + GSAP with canvas flag; 8 s at 1920x1080; font Space Grotesk.
- No variables; Captions are driven by a WORDS array of {text, start, end} in seconds in the source (sample script ends around 8 s); replace it with your transcript timings.
- Scramble: random glyph swapping per character before the final letter locks, seek-safe seeded.
- Colour #00ff41 is a single constant, easy to re-tint.

## Use it for
- Hacker or cybersecurity video captions.
- Sci-fi or Matrix-parody titles.
- Decrypting a secret message beat in a story video.
- Tech trailers with decode reveal.

## Avoid when
- Anything friendly or consumer lifestyle.
- Accessibility-first subtitles; scramble delays readability.

## Pairs with
- SFX: fast digital chatter/typing blips as characters scramble, a crisp lock click when a word resolves, low terminal hum.
- Looks: caption-glitch-rgb, vfx-text-cursor, oscilloscope-trace
