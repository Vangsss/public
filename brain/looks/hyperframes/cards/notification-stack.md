---
slug: notification-stack
name: Notification Stack
category: Product Demo / -
kind: component
install: npx hyperframes add notification-stack
duration_s: 4
aspect: fits host
tech: [gsap]
mood: [dark, product, technical]
energy: low
pace: medium
tags: [notifications, stack, cards, pipeline, status, timeline, updates, queue]
---
## Look
On near-black, dark notification cards slide-settle into a vertical stack with the newest on top: "Upload received", "Transcode started", "Scenes detected", "Draft ready". The active card grows slightly and brightens as the others dim by position.

## How it's built
- GSAP stack with focus index, one card per cue.
- Variables: `titles`, `bodies` (comma lists), `expand` (-1 auto), `cues`, `accent`.
- 1-5 cards; text is quite small at 1080p.
- 4 s.

## Use it for
- Show a pipeline progress (upload to edit to render) in a tool promo.
- Activity log in an app demo.
- Rolling event list for a dev tool or CI explainer.
- "Everything happens automatically" claim.

## Avoid when
- Content with long text per card.

## Pairs with
- SFX: Soft pop per card arrival, subtle tick on focus change.
- Looks: native-notification-pop, code-terminal-run
