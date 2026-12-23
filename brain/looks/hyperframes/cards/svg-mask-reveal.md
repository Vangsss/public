---
slug: svg-mask-reveal
name: SVG Mask Reveal
category: Motion & effects / Effects
kind: component
install: npx hyperframes add svg-mask-reveal
duration_s: 4
aspect: fits host
tech: [gsap]
mood: [premium, techy, glossy]
energy: medium
pace: medium
tags: [text-reveal, svg-mask, gradient, wordmark, title, sweep, mask, gsap]
---
## Look
Large bold "REVEAL" in a copper-to-cyan gradient sits in a dark navy card; a soft feathered sweep wipes left to right and the letters resolve from faint outlines into solid gradient fill. After the sweep it holds with only the card glow around it.

## How it's built
- GSAP drives a feathered gradient sweep over an SVG text mask that exposes slotted media or a gradient fill.
- Variables: `text` (REVEAL), `revealProgress` (100), `featherPx` (24).
- Media slot can take an image or video clipped to the letterforms; uses system/default font unless set.
- 4 s duration; the sweep takes roughly the first second, so the hold is long.

## Use it for
- Video title or channel name where footage plays inside the letters.
- Sponsor/brand wordmark reveal at the start of a branded intro.
- Product launch title card ("INTRODUCING") over dark background.
- Chapter title with b-roll showing through the type.

## Avoid when
- Long phrases; the mask only reads with one short bold word.

## Pairs with
- SFX: Smooth whoosh or riser tracking the left-to-right sweep; Soft airy impact when the last letter fills.
- Looks: blur-in, logo-sting
