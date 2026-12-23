---
slug: macos-notification
name: macOS Notification
category: Social Overlays / -
kind: block
install: npx hyperframes add macos-notification
duration_s: 5.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [clean, minimal, native, subtle]
energy: low
pace: medium
tags: [macos, notification, banner, toast, alert, overlay, desktop, top-right]
---
## Look
A small dark-grey macOS banner in the top-right of a dark navy 16:9 frame with a purple-indigo app icon, tiny caps app name, a bold title and two-line body. It slides in from the right edge, sits, and slides back out. Text in the sample is placeholder (Prompt to replace this title). Very understated: tiny relative to the frame.

## How it's built
- DOM + GSAP, 5 s at 1920x1080, Inter; inline SVG icon; indigo gradient #6366f1 to #8b5cf6.
- No variables; edit title/body/app name in the source.
- Slide-in, hold and slide-out on one timeline.
- Gotcha: the banner is small (about 1/5 of frame width), scale it up for mobile viewers.

## Use it for
- Screen-recording style tutorials where a notification pops during a demo.
- Productivity or SaaS ads showing an alert arrives.
- Gag or story beat where a Mac pings mid-sentence.
- Overlay for 'new message from client' in a workflow video.

## Avoid when
- It carries no real brand detail; swap the icon and text first.
- Full-screen impact; it is intentionally small.

## Pairs with
- SFX: macOS-style notification ding/ping on entry, soft whoosh in and out.
- Looks: slack-notification-ad, notification-cascade, liquid-glass-notification
