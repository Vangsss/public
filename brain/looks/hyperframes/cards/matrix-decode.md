---
slug: matrix-decode
name: Matrix Decode
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add matrix-decode
duration_s: n/a
aspect: fits host (component; preview shown 16:9)
tech: []
mood: [techy, hacker, retro, neon, glitchy]
energy: medium
pace: medium
tags: [decode, scramble, matrix, hacker, terminal, reveal, green, text, cypher]
---
## Look
A dark panel labelled MATRIX DECODE holds a row of glowing green rounded characters, one cell per letter of the target word. The sheet shows every cell as a zero-like glyph in all frames, so the character-by-character resolve is not clearly visible in the samples; by design random characters resolve left to right into the target.

## How it's built
- DOM + GSAP; one scrambling cell per character, up to 32; cells fade in with 0.035 s stagger.
- Variables: text ('HYPERFRAMES'), accent (green default / blue / violet), size (64), glow (none / standard / strong).
- Font follows host (Inter fallback); glow via text-shadow.
- Not tied to a duration; the resolve length follows the host clip.

## Use it for
- Cyber or hacking themed intro or cutaway ('ACCESS GRANTED').
- Reveal of a code name or product name in a tech teaser.
- Transition into a data or AI scene.
- Gaming video text-overlay joke.

## Avoid when
- Non-tech brands.
- Long names beyond 32 characters; or without checking the sampled look.

## Pairs with
- SFX: Digital chatter or data-beep burst while scrambling; Short tick per locked letter; Low confirm tone at the final lock.
- Looks: scramble-reveal, rgb-glitch-text
