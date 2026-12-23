---
slug: icon-swap
name: Icon Swap
category: Motion & effects / Motion Primitives
kind: component
install: npx hyperframes add icon-swap
duration_s: n/a
aspect: fits host
tech: []
mood: [crisp, minimal, app-like]
energy: low
pace: fast
tags: [icon, swap, toolbar, state-change, blur, scale, button, ui]
---
## Look
A tiny black rounded tile on a light grey page changes from a "+" to the text "OK" with a scale-and-blur crossfade, then rests. Very small element, lots of empty space.

## How it's built
- CSS/DOM primitive: outgoing icon scales down with blur while incoming scales up.
- Variables: `tone` (dark), `size` (standard), `shape` (rounded), `blur` (standard).
- No assets; icons are inline.
- No fixed duration.

## Use it for
- Button state change (add, then confirmed) in a UI demo.
- Toolbar action feedback in an app tutorial.
- Detail element in a mockup scene.
- Pair with cursor clicks for click-and-confirm shots.

## Avoid when
- Standalone beats; the icon is too small to carry a scene.

## Pairs with
- SFX: Soft click then a light confirmation tick.
- Looks: success-check, menu-morph
