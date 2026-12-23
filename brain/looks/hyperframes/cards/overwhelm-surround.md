---
slug: overwhelm-surround
name: Overwhelm Surround
category: Motion & effects / Effects
kind: component
install: npx hyperframes add overwhelm-surround
duration_s: 4.5
aspect: fits host
tech: [gsap]
mood: [anxious, dramatic, techy, dark]
energy: high
pace: fast
tags: [overwhelm, notifications, pressure, swarm, focus, agitate, tabs, chaos]
---
## Look
A dark navy panel with a calm rounded tile labelled 'Focus' (later 'You') in the centre. Dozens of small chips (Inbox, Due, ASAP, 99+, 4 alerts, Draft, Review, Update, Syncing) in cyan, orange and grey fly in from every edge in swooping arcs and crowd tighter around the subject until it is surrounded by a dense ring; the still centre stays legible. Dark blue, cyan and orange with white text.

## How it's built
- DOM + GSAP; chips accelerate inward from all edges around a still centre.
- Variables: count 16 (clamped 8-24), centerLabel 'You' (empty string hides the text), intensity 1.
- 4.5s; peak crowd is fuller with higher count.
- Pressure is spatial - the calm centre keeps the chaos readable.

## Use it for
- Visualizing overload, burnout or too many tabs in a productivity video
- 'Everything wants your attention' hook before a pitch
- Mental-health or digital-detox content
- Contrast with a calm solution scene afterwards

## Avoid when
- Positive/upbeat messaging
- Very short hooks - the build needs about 3s

## Pairs with
- SFX: swarming whoosh and rapid ping layers building in density, heartbeat or rising tension riser, abrupt cut-to-silence at the peak.
- Looks: notification-pileup, push-in, pull-back-reveal
