---
slug: chat-message
name: Chat Message
category: Motion & effects / Motion Primitives
kind: component
install: npx hyperframes add chat-message
duration_s: 3
aspect: fits host
tech: [gsap]
mood: [casual, social, mobile]
energy: low
pace: medium
tags: [chat, imessage, message, bubble, phone, dm, text-message, mockup]
---
## Look
A black phone mock on a dark green stage cycles through five message types: a grey received bubble, a blue sent bubble with emoji, a row of large emoji, an image tile with a green play button, and a link card. Each pops from its sender's corner at scale 0.75 over about 0.12 s. A mono caption beside the phone names the mode.

## How it's built
- DOM + GSAP; one message entry on a measured spring-like pop.
- Variables: `type` (sent/recv/emoji/img/card), `text` ("wait look"), `cardTitle`, `cardDomain`, `tail` (on).
- Pairs with chat-thread for a full conversation.
- Side caption is demo chrome, not part of the component; 3 s.

## Use it for
- Show a single text message reaction in a skit or story video.
- "A friend texted me" hook in a TikTok.
- Link-share callout in a product teaser.
- Mock DM from a fan or client in a testimonial edit.

## Avoid when
- Long conversations; use chat-thread instead.

## Pairs with
- SFX: iMessage-style send/receive whoosh and tri-tone on arrival.
- Looks: chat-thread, typing-indicator
