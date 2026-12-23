---
slug: text-state-swap
name: Text State Swap
category: Motion & effects / Motion Primitives
kind: component
install: npx hyperframes add text-state-swap
duration_s: n/a
aspect: fits host
tech: []
mood: [clean, product, quiet]
energy: low
pace: fast
tags: [text-swap, state, status, saving, saved, blur, ui, label]
---
## Look
A white "DRAFT" card with a green status dot and skeleton lines changes its bold label from "Saving draft" to "Saved" by blurring the outgoing text away and lifting the new text in. Then it rests.

## How it's built
- DOM/CSS primitive, outgoing blur plus incoming lift.
- Variables: `from-text` (Saving draft), `to-text` (Saved), `distance` (standard), `tone` (ink).
- No assets.
- No fixed duration.

## Use it for
- Show a state change in an app demo ("Uploading to Done").
- Before/after label swap in an explainer.
- Status updates in a dev tutorial.
- Subtle punctuation in a UI mockup.

## Avoid when
- Cinematic title moments.

## Pairs with
- SFX: Tiny click and soft chime on "Saved".
- Looks: icon-swap, success-check
