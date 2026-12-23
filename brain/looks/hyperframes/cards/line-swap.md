---
slug: line-swap
name: Line Swap
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add line-swap
duration_s: 3.5
aspect: fits host (component; preview shown 16:9)
tech: [gsap]
mood: [editorial, modern, dark, confident, sharp]
energy: medium
pace: medium
tags: [line-swap, mask, text, statement, replace, underline, two-beat, contrast, setup-punchline]
---
## Look
White line on near-black ('Everyone ships demos.') holds in the center, then exits upward through a mask while the next line ('Almost nobody ships proof.') enters from below on the same beat, and an accent underline draws under the keyword 'proof'. Calm, confident, with a clean overflow-hidden mask.

## How it's built
- DOM + GSAP, 3.5 s; masked (overflow hidden) vertical swap on one beat.
- Variables: line_a, line_b, swap_at (1.5 s default), underline_word ('control' default), accent (green / blue / violet), exit (none / fade / up).
- Palette #0b0c0e / #f8fafc / #71f5a7 / #61a8ff / #c5a3ff.
- The underline draws only after line B has landed.

## Use it for
- Problem-versus-solution statement pair in an explainer or pitch.
- Myth-versus-fact in a short.
- Before/after wording in a sponsor read.
- Setup then punchline text over a black-card cutaway.

## Avoid when
- More than two lines; use line-by-line-slide.
- Bright backgrounds without recolouring.

## Pairs with
- SFX: Soft whoosh on the swap at ~1.5 s; Pen scratch or tick as the underline draws; Low hit on line B landing.
- Looks: caret-swap, strikethrough-replace
