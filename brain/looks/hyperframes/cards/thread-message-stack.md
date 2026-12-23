---
slug: thread-message-stack
name: Thread Message Stack
category: Social Overlays / -
kind: block
install: npx hyperframes add thread-message-stack
duration_s: 8.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [casual, dark, warm, social]
energy: low
pace: medium
tags: [messages, chat, imessage, bubbles, stack, overlay, blurred-background, dialogue]
---
## Look
A blurred warm-brown, amber and violet bokeh background with iMessage-like bubbles stacking from the bottom: a small 'Northbeam support' label over a grey incoming bubble ('wait, that is actually wild') followed by blue outgoing bubbles and more grey ones ('way ahead of you', 'he owes you dinner for this one'). Each new bubble pops in at the bottom and older ones push upward and fade slightly. Grey and blue bubbles on a dark blurred ground.

## How it's built
- DOM + GSAP, 8 s at 1920x1080; no external assets or fonts.
- Source-owned conversation: edit the messages array (side, text, sender label) directly; arbitrary counts supported.
- Bubbles enter from below with push-up of the earlier stack.
- Background is a CSS blurred gradient; replace with footage if you want it as an overlay.

## Use it for
- Showing text-message reactions or a conversation in a commentary or story video.
- Testimonial or 'friends said this' social proof beat.
- Skit where characters 'text' each other.
- Overlay a message stack on B-roll in a landscape video.

## Avoid when
- Vertical phone formats without repositioning; it is designed for 16:9.
- Long threads; space runs out quickly.

## Pairs with
- SFX: iMessage send/receive pops per bubble, soft whoosh on stack shifts, subtle typing indicator tick.
- Looks: message-thread-reveal, reddit-post, yt-comment-card
