---
slug: scramble-reveal
name: Scramble Reveal
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add scramble-reveal
duration_s: 3
aspect: fits host (component; preview shown 16:9)
tech: [gsap]
mood: [techy, hacker, clean, modern, precise]
energy: medium
pace: medium
tags: [scramble, decode, text-reveal, terminal, lock, left-to-right, hacker, headline, glyph]
---
## Look
Violet tracked caps on near-black cycle through wrong characters ('S5UD Z#YZ', 'SEEK J+N<', 'SEEK SA8*') and lock left to right until the target ('SEEK SAFE') is stable; the sheet shows this as a clear progression across frames, then still text. A soft rounded dark panel sits behind it.

## How it's built
- DOM + GSAP, 3 s: 0.42 s curved arrival and a complete left-to-right lock over ~1.65 s, 0.45 s exit if fade/up.
- Variables: text ('HYPERFRAMES'), accent (green / blue / violet), style (terminal / clean), exit (none / fade / up).
- Deterministic glyph rows (no true randomness), so each render is identical.
- Palette #f8fafc / #475569 / #0b1016 / accents.

## Use it for
- Hacker/cyber reveal of a word in a tech explainer or crime documentary.
- Decrypting a name or code in a puzzle or alternate-reality video.
- Title card for an AI or security topic.
- Short text hit when a 'secret' is revealed.

## Avoid when
- Warm, human topics.
- Anything where the scrambling letters would be mistaken for a rendering bug.

## Pairs with
- SFX: Rapid keyboard/computer-chatter tick-tick during the scramble; Locking click per letter; Confirm beep when fully resolved.
- Looks: matrix-decode, particle-text-dissolve
