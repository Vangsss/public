---
slug: typing-indicator
name: Typing Indicator
category: Motion & effects / Motion Primitives
kind: component
install: npx hyperframes add typing-indicator
duration_s: n/a
aspect: fits host
tech: []
mood: [casual, suspenseful, mobile]
energy: low
pace: medium
tags: [typing-dots, chat, imessage, waiting, bubble, phone, suspense, dm]
---
## Look
A black phone on a dark green stage shows a grey message bubble; a three-dot typing bubble pops in beneath it, holds as dots pulse, then vanishes just as a blue sent bubble lands. A mono caption beside the phone lists timings.

## How it's built
- GSAP pop-in (0.10 s, scale 0.4 to 1) and a hold, with an optional bounded wave on the dots.
- Variables: `size` (124), `tone` (dark), `tail` (on).
- Pairs with chat-message and chat-thread.
- No fixed duration.

## Use it for
- Build suspense before a punchline reply in a skit.
- "They're typing..." beat in a story time.
- Customer support or DM mock in a product explainer.
- Pre-roll before an AI answer appears.

## Avoid when
- Non-chat contexts.

## Pairs with
- SFX: Soft bubble pop, subtle repeating dot-pulse blips, message send whoosh.
- Looks: chat-message, chat-thread
