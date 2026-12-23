---
slug: touch-indicator
name: Touch Indicator
category: Cursors / -
kind: component
install: npx hyperframes add touch-indicator
duration_s: n/a
aspect: fits host
tech: []
mood: [mobile, tactile, product, soft]
energy: low
pace: medium
tags: [touch, tap, swipe, mobile, finger, gesture, phone-ui, like-button]
---
## Look
A dark phone-feed UI (Feed header, a purple-sunset lake photo, heart/comment/share row) centred on near-black. A translucent grey contact circle touches the heart exactly when it responds, the heart fills pink and the count ticks 128 to 129, and the circle lifts. Dark charcoal UI with a magenta heart accent; very quiet, short moment.

## How it's built
- DOM sub-composition (no tech tagged); the gesture circle is an actor you place on a host target.
- Variables: gesture tap|swipe, polarity light|dark, targetX/Y 50/55 (% of host).
- Obeys touch physics: appears with a touch-down, causes a same-frame response, always lifts.
- Duration is host-driven (n/a); the example shows about 3s.

## Use it for
- Mobile app demo showing a like/tap/swipe interaction
- Explaining a gesture in an app tutorial
- Social-app promo (heart, save, follow taps)
- Vertical-format UI explainers

## Avoid when
- Desktop UI demos where a cursor reads better
- If you need the finger visible - it is only a translucent dot

## Pairs with
- SFX: soft finger tap tick, heart-pop sound, subtle haptic-like thump on touch-down, small count tick.
- Looks: device-frame-stage, parallax-device-dive, notification-pileup
