---
slug: decline-chart
name: Decline Chart
category: Data & charts / Data
kind: component
install: npx hyperframes add decline-chart
duration_s: 4.0
aspect: fits host
tech: [gsap]
mood: [somber, dark, dramatic, serious]
energy: medium
pace: slow
tags: [decline, drop, retention, downturn, line-chart, countdown, negative, churn]
---
## Look
A dark glass card labelled 'WEEKLY RETENTION' with a big white number top-right that counts down (91, 68, 43, 31, 26). A pink-red (#fb7185-ish) line draws diagonally downward across the card, and the teal-cyan ambient glow in the background dims and desaturates toward black as the number falls. Ends on a bottomed-out line and a dark card with no recovery.

## How it's built
- DOM + GSAP; line draw, count and ambient darkening all derive from one progress value.
- Variables: label 'Retention', start_value 82, end_value 34 (sample shows 91 to 26 - different props).
- Envelope: IN 0.55s, elastic HOLD for the decline, OUT 0.45s; 4.0s default.
- Intentionally has no recovery frame.

## Use it for
- Showing a crash or drop (subscribers, retention, stock, sales)
- Problem section in a 'why X is failing' video
- Doom-and-gloom beat in a finance or startup story
- Before-state for a case study before a fix

## Avoid when
- Positive messaging - the mood is bleak
- When viewers need to read axis detail

## Pairs with
- SFX: slow descending pitched drone, heartbeat or low thud at the end, ticking counter, soft vinyl-slow-down effect.
- Looks: conic-progress-ring, chart-story, pull-back-reveal
