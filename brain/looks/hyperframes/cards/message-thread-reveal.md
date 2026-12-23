---
slug: message-thread-reveal
name: Message Thread Reveal
category: Showcases / -
kind: block
install: npx hyperframes add message-thread-reveal
duration_s: 25.8
aspect: 9:16 1080x1920
tech: [gsap]
mood: [casual, social, storytelling, tactile]
energy: medium
pace: medium
tags: [imessage, chat-ad, phone, typing-indicator, link-card, emoji, closing-card, vertical]
---
## Look
A dark iMessage-style phone with a green contact avatar (Rachel) on near-black. Bubbles pop in one after another: grey incoming ones, blue outgoing ones, typing-indicator dots, a shared link card with image, three exploding-head emoji, Delivered receipts, and the thread scrolls up beat by beat. The last frame cuts to a cream closing card with a logo, 5 gold stars, three icon labels and a mint CTA button. Dark UI to warm cream.

## How it's built
- DOM + GSAP, 1080x1920, ~25.8 s, 21 variables: contactName, questionMessage, teaserMessage, cardImage, cardTitle, cardDomain and more message/CTA fields.
- Bubble timing measured per message; typing indicator, delivered receipts and scroll are all timeline-driven.
- Asset: assets/card-image.jpg for the link card; no custom fonts.
- 72 KB source; long and detailed.

## Use it for
- Chat-ad in a UGC style: 'friend asks, you reveal the product'.
- Story-time Shorts told as a text thread.
- Social proof / word-of-mouth vertical ad ending in a CTA card.
- Explainer where a skeptical friend learns about a tool.

## Avoid when
- Landscape edits.
- Anything where a fake text thread may be mistaken for real messages without disclosure.

## Pairs with
- SFX: iMessage receive and send tones on each bubble, typing indicator pops, tiny whoosh on link card, soft scroll swish, upbeat chime on the closing card.
- Looks: chatgpt-exchange, slack-notification-ad, notification-cascade
