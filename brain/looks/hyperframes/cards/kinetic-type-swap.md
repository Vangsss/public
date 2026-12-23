---
slug: kinetic-type-swap
name: Kinetic Type Swap
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add kinetic-type-swap
duration_s: 4
aspect: fits host (component; preview shown 16:9)
tech: [gsap]
mood: [techy, modern, polished, dark, conceptual]
energy: medium
pace: medium
tags: [kinetic-type, word-swap, rolling-slot, text, options, sentence, accent, slot-machine, headline]
---
## Look
White sentence on a dark panel with a purple glow ('Make ___ visible'): one violet word in a fixed masked slot rolls vertically through alternatives (motion, meaning, momentum) and settles on the last, while the surrounding words never move. The sheet shows the slot on 'motion', 'meaning', then 'momentum' and the sentence staying centered.

## How it's built
- DOM + GSAP, 4 s; the slot is sized to the widest word and masked, so the sentence does not jump.
- Variables: prefix ('Ship'), options (comma list), suffix, cues (optional per-word timing), accent (green / blue / violet), exit (none / fade / up).
- Accents #71f5a7 / #61a8ff / #c5a3ff; base #f8fafc on a dark panel.
- Use cues to land each option on a specific time or beat.

## Use it for
- Hook where you cycle through words and land on the point: 'Make video EASY / FAST / YOURS'.
- Value-prop line in a SaaS promo with rotating benefits.
- Tutorial intro: 'Learn ___ in 10 minutes' cycling topics.
- Beat-synced list of options before the reveal in a short.

## Avoid when
- Light backgrounds unless recoloured.
- More than about six options in 4 s; it becomes a blur.

## Pairs with
- SFX: Click or tick per roll; Slot-machine style ratchet building to the final word; Soft ding on settle.
- Looks: ticker-takeover, line-swap
