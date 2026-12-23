---
slug: caption-neon-accent
name: Neon Accent
category: Text & captions / Captions
kind: component
install: npx hyperframes add caption-neon-accent
duration_s: 8.0
aspect: 16:9 1920x1080
tech: [canvas, gsap]
mood: [bold, loud, social, glowing]
energy: high
pace: fast
tags: [captions, neon, glow, wiggle, multi-colour, keyword-accent, montserrat, short-form]
---
## Look
Bold white Montserrat caps with a soft white outer glow, in two-line groups low-centre on black. Emphasis words switch to neon yellow (GREAT, VIDEO, DRAG, DROP) or neon green (HTML, PROFESSIONAL, CODE), each glowing with a halo and a slight wiggle drift. Black, white, #53FF01 green, #FCFF00 yellow, #FF0002 red.

## How it's built
- DOM + GSAP with canvas flag; 8 s at 1920x1080; font Montserrat.
- No variables; Captions are driven by a WORDS array of {text, start, end} in seconds in the source (sample script ends around 8 s); replace it with your transcript timings.
- Neon glow via layered text-shadow; wiggle drift is a gentle random-looking but deterministic offset.
- Palette in source includes yellow, green and red accents.

## Use it for
- High-energy Shorts captions with colourful keywords.
- Gaming or nightlife content.
- Promo trailers with neon aesthetic.
- Social ads that need word-level emphasis.

## Avoid when
- Minimal, premium or corporate looks.
- Light backgrounds where glow disappears.

## Pairs with
- SFX: short electric buzz or sparkle on glow words, subtle whoosh as groups change.
- Looks: caption-neon-glow, caption-highlight, caption-emoji-pop
