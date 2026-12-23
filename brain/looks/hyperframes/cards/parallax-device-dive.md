---
slug: parallax-device-dive
name: Parallax Device Dive
category: Motion & effects / Effects
kind: component
install: npx hyperframes add parallax-device-dive
duration_s: 4.5
aspect: fits host
tech: [gsap]
mood: [premium, cinematic, product, modern]
energy: medium
pace: medium
tags: [phone, dive, camera, push-through, app-demo, parallax, dashboard, transition]
---
## Look
A black stage with a faint rounded frame. A white iPhone-style phone ('Launch Control' dashboard with a dark 24.8k hero card, bar chart and two small stat cards: 8.4%, 12,604) rises into view and settles, drifts subtly, then the camera dives straight through its screen: the header, hero card and supporting cards separate at different depths and expand until the UI fills the frame. Black, white and grey with the accent (default blue) on highlights.

## How it's built
- DOM + GSAP; layered app UI at different apparent depths during the push.
- Variables: accent green|blue|violet (default blue), app_title 'Dashboard' (sheet shows 'Launch Control').
- Envelope: IN 1.05s (phone rises and settles), elastic HOLD with device drift, OUT 1.65s (camera dives through the screen so the UI becomes the stage); 4.5s default; never timeScale.
- OUT is a camera exit from the hardware into app UI, so follow it with an app scene.

## Use it for
- App launch or feature video: phone to full-screen UI transition
- Bridging from a lifestyle/device shot into a screen recording
- Teaser trailer for a mobile product
- Section change from intro to demo

## Avoid when
- Non-app content
- When the device itself must stay the hero for the whole clip

## Pairs with
- SFX: smooth rising whoosh with the phone lift, soft thud at settle, deep acceleration whoosh during the dive, glassy UI shimmer as the screen fills.
- Looks: device-frame-stage, ui-focus-zoom, parallax-zoom
