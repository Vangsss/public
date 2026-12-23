---
slug: sheet-spring-up
name: Sheet Spring-Up
category: Motion & effects / Motion Primitives
kind: component
install: npx hyperframes add sheet-spring-up
duration_s: n/a
aspect: fits host
tech: []
mood: [polished, mobile, springy]
energy: medium
pace: fast
tags: [bottom-sheet, spring, ios, modal, share-sheet, phone, overshoot, mobile]
---
## Look
On a dark green stage a black phone shows a green gradient screen with soft blobs; a white "Share" sheet with a video thumbnail and Decline/Accept buttons rushes up from below, overshoots its resting place, and settles back. A mono caption beside the phone lists spring stats.

## How it's built
- GSAP driven by a real spring curve sampled frame by frame from reference footage (22 steps, no approximated ease).
- Variables: `width` (668), `radius` (34), `tone` (light).
- Phone frame and caption are demo chrome.
- No fixed duration.

## Use it for
- Share/permission dialog in a mobile app promo.
- Bottom-sheet reveal in a UX walkthrough.
- Phone-based "reward" popup in a game or app ad.
- Pair with gesture-tap for an in-app flow.

## Avoid when
- Desktop-only demos.

## Pairs with
- SFX: Soft whoosh rising with the sheet, small thud and settle tick.
- Looks: gesture-tap, native-notification-pop
