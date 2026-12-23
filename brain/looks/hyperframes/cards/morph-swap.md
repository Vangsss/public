---
slug: morph-swap
name: Morph Swap
category: Motion & effects / Effects
kind: component
install: npx hyperframes add morph-swap
duration_s: 3.5
aspect: fits host
tech: [gsap]
mood: [smooth, clean, modern, dark]
energy: medium
pace: medium
tags: [morph, swap, transition, condense, reshape, cards, slots, bridge]
---
## Look
A dark near-black scene with a small grey wireframe card (title bar and text lines) centred in a faint frame. At the swap point the card squeezes horizontally (reshaping into a narrow tall shape with stretch) while a lavender-violet card with a purple title bar and lines grows from the same centre, settling as a taller tile and holding. Dark neutrals into lavender-purple.

## How it's built
- DOM + GSAP; two slotted siblings stacked at a shared centre with transform-origin 50% 50%.
- Variables: swap_at 1.4s, register condense|reshape, accent green (sheet shows violet), exit none.
- Condense: A shrink-fades toward centre while B scales up (outgoing power2.in, incoming back.out, 0.15s overlap). Reshape: A morphs on scaleX/scaleY while fading and B relaxes from that silhouette - transforms only, never width/height tweens.
- Slots [data-slot="a"] and [data-slot="b"]; token card defaults render when slots are empty; 3.5s.

## Use it for
- Problem to solution swap in an explainer (reshape = problem morph, condense = close)
- Replacing one UI card with another in a product demo
- Smooth object-to-object transitions in motion graphics
- Before/after states in a data story

## Avoid when
- Complex multi-element scenes - it morphs two single blocks
- Hard-cut style edits

## Pairs with
- SFX: soft squish/stretch whoosh for the reshape, light pop as B lands, quiet low thud on settle.
- Looks: match-cut, before-after-wipe, cut-the-curve
