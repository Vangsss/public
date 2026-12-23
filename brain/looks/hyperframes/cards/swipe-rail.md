---
slug: swipe-rail
name: Swipe Rail
category: Motion Scenes / -
kind: component
install: npx hyperframes add swipe-rail
duration_s: 4
aspect: fits host
tech: [gsap]
mood: [app-demo, tactile, smooth]
energy: medium
pace: fast
tags: [swipe, carousel, rail, drag, chapters, cards, touch, momentum]
---
## Look
A dark navy rail of cards (Chapter 3 highlighted white, Chapter 4 and 5 grey) is dragged by a translucent lavender touch circle, carries momentum, and snaps to Chapter 4 as the new focused white card.

## How it's built
- GSAP: touch circle leads a fast drag, momentum carry, settle snap.
- Variables: `card_count` (4), `accent`, `card_label_prefix` (Feature).
- Card content is a placeholder.
- 4 s.

## Use it for
- Swiping through chapters or features in a mobile demo.
- Course syllabus carousel.
- Showing "next item" navigation in a UI explainer.
- Portfolio slider shot.

## Avoid when
- Desktop UIs without touch.

## Pairs with
- SFX: Swipe whoosh, soft thump as the card snaps.
- Looks: velocity-throw-snap, gesture-tap
