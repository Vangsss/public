---
slug: success-check
name: Success Check
category: Motion & effects / Motion Primitives
kind: component
install: npx hyperframes add success-check
duration_s: n/a
aspect: fits host
tech: []
mood: [positive, crisp, tiny]
energy: low
pace: fast
tags: [success, checkmark, confirm, done, ring-pop, path-draw, ui, green]
---
## Look
On a light page a tiny mint circle blooms, a green ring pops and a check mark draws itself with a subtle rotate-blur. Small mint glow, then still.

## How it's built
- SVG path draw plus ring scale and rotate-blur via DOM/GSAP.
- Variables: `tint` (green), `size` (standard), `ring` (standard), `spin` (standard).
- No assets.
- No fixed duration.

## Use it for
- "Payment done"/"upload complete" beat in an app demo.
- Task completion in a productivity explainer.
- Checklist tick in a how-to.
- Pair with a final CTA to signal success.

## Avoid when
- Large hero moments; it is small at default size.

## Pairs with
- SFX: Short bright chime/ding on the check, soft pop on ring.
- Looks: icon-morph-beat, marker-checklist-card
