---
slug: caption-particle-burst
name: Particle Burst
category: Text & captions / Captions
kind: component
install: npx hyperframes add caption-particle-burst
duration_s: 8.0
aspect: 16:9 1920x1080
tech: [canvas, gsap]
mood: [playful, energetic, celebratory, social]
energy: high
pace: fast
tags: [captions, particles, burst, confetti, keyword, outfit, white-grey, colourful-dots]
---
## Look
Grey bold Outfit caps along the bottom with the current word lit in white; on keyword words (HTML) the text flashes yellow and a small spray of coloured specks (cyan, pink, orange, purple, yellow) explodes outward. Particles are tiny and sparse in the sampled frames. Mostly black, grey and white with brief colour pops.

## How it's built
- DOM + GSAP with canvas flag; 8 s at 1920x1080; font Outfit.
- No variables; Captions are driven by a WORDS array of {text, start, end} in seconds in the source (sample script ends around 8 s); replace it with your transcript timings. Marked keywords trigger bursts.
- Particles drawn on a canvas, deterministic seeded motion.
- Colours: #FFD700, #FF6B35, #FF3C78, #9B5DE5, #00BBF9.

## Use it for
- Celebration or announcement captions with keyword pops.
- Kids and entertainment content.
- Product hype videos where one word needs emphasis.
- Milestone shout-outs in creator videos.

## Avoid when
- Quiet, serious content.
- If you need larger or denser particles, edit the burst size.

## Pairs with
- SFX: pop or confetti-pop on each keyword, tiny sparkle chimes, soft whoosh on group changes.
- Looks: caption-emoji-pop, caption-gradient-fill, apple-money-count
