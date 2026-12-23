---
slug: chat-thread
name: Chat Thread
category: Motion Scenes / -
kind: component
install: npx hyperframes add chat-thread
duration_s: 12
aspect: fits host
tech: [gsap]
mood: [casual, authentic, mobile]
energy: medium
pace: medium
tags: [chat, thread, imessage, conversation, phone, dm, messaging, story]
---
## Look
On a dark green stage a black phone shows a full iMessage-style thread: grey received bubbles, blue sent bubbles, a green video link card, large emoji row and a Delivered receipt; messages pop in one after another and the thread scrolls up. A status bar, back badge and contact avatar sit at the top.

## How it's built
- DOM + GSAP; each message picks its type by prefix (recv:, sent:, emoji:, img:, card:) and heights are measured at mount.
- Variables: `contact` (Rachel), `unread` (12), `messages` (prefixed list).
- Bubbles use the same 0.75 scale pop (0.12 s) as chat-message.
- 12 s; long, so trim for short formats.

## Use it for
- Full text-conversation story in a skit or "story time" video.
- Mock customer chat in a product ad.
- Hook where a friend recommends a tool.
- Narrative backbone of a TikTok built on screenshots.

## Avoid when
- Brand pieces that cannot use iOS-style UI.

## Pairs with
- SFX: Message sent/received sounds per bubble, typing blips, haptic tap.
- Looks: chat-message, typing-indicator
