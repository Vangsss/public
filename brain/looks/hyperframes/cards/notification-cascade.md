---
slug: notification-cascade
name: Notification Cascade
category: Showcases / -
kind: block
install: npx hyperframes add notification-cascade
duration_s: 14.0
aspect: 9:16 1080x1920
tech: [gsap]
mood: [modern, calm, real-world, promotional]
energy: medium
pace: medium
tags: [notifications, phone, stack, lock-screen, video-ad, b-roll, vertical, closing-card]
---
## Look
A warm wooden desk with a black phone lying on it, softly lit. Frosted-glass notification banners (green message icon, 'New render', short messages, HyperFrames label) slide in one by one, each pushing the pile down as 'Show less' and close buttons appear. The stack then lifts away and the video cuts to a dark charcoal card with serif 'SHIP VIDEO FROM HTML' in white and mint, logo, and URL. Warm wood and cream glass to near-black with mint text.

## How it's built
- DOM + GSAP over a still background image (wood desk and phone), 1080x1920, 14 s.
- 10 variables: notifTitle, message1..4, appName, closing card copy and logo.
- Banners animate in with stagger and push logic; the whole stack lifts out before the end card.
- Background image and logo are bundled assets.

## Use it for
- Ad showing a product firing off notifications (sales, renders, alerts).
- Hook for productivity/automation tools: 'imagine your phone pinged when...'.
- Social proof sequence of messages stacking up.
- B-roll intro that transitions to a branded closing card.

## Avoid when
- Wide formats.
- Strict-brand uses where fake notification UI is risky or misleading.

## Pairs with
- SFX: phone notification ping or buzz per banner, soft whoosh for stack push, glass tick on 'Show less', airy swoosh as the stack lifts, short sting on end card.
- Looks: slack-notification-ad, message-thread-reveal, macos-notification
