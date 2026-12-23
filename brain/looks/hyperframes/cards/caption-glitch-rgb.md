---
slug: caption-glitch-rgb
name: Glitch RGB
category: Text & captions / Captions
kind: component
install: npx hyperframes add caption-glitch-rgb
duration_s: 8.0
aspect: 16:9 1920x1080
tech: [canvas, gsap]
mood: [edgy, techy, digital, punchy]
energy: high
pace: fast
tags: [captions, glitch, rgb-split, chromatic-aberration, scanlines, crt, space-grotesk, cyber]
---
## Look
Bold white Space Grotesk caps centred low on near-black. Emphasis words (HTML, VIDEO.) get a cyan and magenta RGB split offset with jitter, a faint CRT scanline overlay, and brief glitch flicker on entrance. The rest of the words are clean white. Black with #ff003c red and #00e5ff cyan fringes.

## How it's built
- DOM + GSAP with canvas flag; 8 s at 1920x1080; font Space Grotesk.
- No variables; Captions are driven by a WORDS array of {text, start, end} in seconds in the source (sample script ends around 8 s); replace it with your transcript timings.
- RGB offset uses red (#ff003c) and cyan (#00e5ff) shadows; scanline overlay is a CSS gradient.
- Glitch jitter is keyed per word, seek-safe.

## Use it for
- Tech, gaming or cyber-themed captions.
- Glitch-style hook text on a Short.
- Music or hacker-culture videos.
- Emphasising keywords with a digital scramble.

## Avoid when
- Calm, friendly or luxury brands.
- Accessibility-first captions; RGB split reduces legibility.

## Pairs with
- SFX: short digital glitch/static blip on each emphasis, soft CRT buzz, data-bit ticks.
- Looks: caption-matrix-decode, vfx-text-cursor, caption-neon-glow
