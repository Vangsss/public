---
slug: badge-pop
name: Badge Pop
category: Motion & effects / Motion Primitives
kind: component
install: npx hyperframes add badge-pop
duration_s: n/a
aspect: fits host
tech: []
mood: [crisp, playful, notification]
energy: medium
pace: fast
tags: [badge, notification, bell, counter, pop, elastic, ui, alert]
---
## Look
A white rounded tile with a black bell icon appears on a light grey page, and a red circular "3" badge pops onto its corner with elastic overshoot. After the pop everything is still.

## How it's built
- CSS/DOM with elastic scale and a count reveal; inspired by transitions.dev.
- Variables: `count` (3), `accent` (red), `surface` (light).
- No assets; icon is inline SVG.
- No fixed duration.

## Use it for
- Notification-count beat in a "my inbox is a mess" skit.
- App-feature explainer showing alerts.
- Subscriber bell callout on a YouTube channel.
- Mock UI detail in a phone-based scene.

## Avoid when
- Anything requiring more than a single quick accent.

## Pairs with
- SFX: Pop plus short notification ping at the badge landing.
- Looks: native-notification-pop, spring-pop
