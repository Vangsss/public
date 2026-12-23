---
slug: echo-trail
name: Echo Trail
category: Product Demo / -
kind: component
install: npx hyperframes add echo-trail
duration_s: 3.5
aspect: fits host
tech: [gsap]
mood: [kinetic, sleek, light]
energy: medium
pace: fast
tags: [echo, trail, ghost, motion, afterimage, card-fly, sweep, stepped]
---
## Look
A small white card with a dark dot and skeleton lines flies in a diagonal arc across a pale page leaving four ghosted copies that fade behind it; the echoes collapse into the settled card at rest in the lower right. Gentle, light.

## How it's built
- GSAP: N ghost copies rendered at t minus i times delta with stepped-down opacity.
- Variables: `echoes` (4), `delta` (0.09 s), `path` (sweep), `accent`, `exit`.
- Works with any element as the moving item.
- 3.5 s.

## Use it for
- Add speed to a card or sticker flying across the frame.
- Notification or icon flying to its target in a UI demo.
- Stylised motion accent for a logo or button.
- Retro "ghosting" effect on text.

## Avoid when
- Slow minimal layouts.

## Pairs with
- SFX: Whoosh with doppler, tiny layered ticks that trail off.
- Looks: physical-exit, whip-pan-cut
