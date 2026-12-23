---
slug: gesture-tap
name: Gesture Tap
category: Motion Scenes / -
kind: component
install: npx hyperframes add gesture-tap
duration_s: 3
aspect: fits host
tech: [gsap]
mood: [app-demo, tactile, polished]
energy: medium
pace: medium
tags: [tap, touch, button, mobile, gesture, profile-card, follow, ui-demo]
---
## Look
A white profile card ("Maya Chen") on a dark stage carries a black "Connect" pill; a translucent touch circle taps it, the button releases into a lavender "Connected" state, and the card lifts away and dims. Neat, quiet app-demo choreography.

## How it's built
- GSAP: contact circle tap, press/release scale, state recolour; some canvas dependency.
- Variables: `tap_label` (Follow), `response_label` (Following), `accent` (green).
- Card contents are placeholders; replace avatar and name.
- 3 s.

## Use it for
- "Tap to follow/subscribe" moment in a social or app promo.
- Onboarding step in an app tutorial.
- Highlight the key button in a mobile feature walkthrough.
- Phone-demo with a touch indicator.

## Avoid when
- Desktop pointer demos; use a cursor component.

## Pairs with
- SFX: Tap click, soft confirm tone on the state flip, tiny whoosh on card lift.
- Looks: swipe-rail, sheet-spring-up
