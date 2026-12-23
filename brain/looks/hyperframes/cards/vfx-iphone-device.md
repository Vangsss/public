---
slug: vfx-iphone-device
name: iPhone & MacBook 3D Showcase
category: Surfaces / HTML-in-Canvas
kind: block
install: npx hyperframes add vfx-iphone-device
duration_s: 15.0
aspect: 16:9 1920x1080
tech: [canvas, gsap, three, webgl]
mood: [premium, techy, clean, showcase]
energy: medium
pace: medium
tags: [iphone, macbook, 3d-model, product-review, turntable, gltf, three-js, device-mockup]
---
## Look
A real 3D iPhone (orange back with triple camera) stands on a pale grey table in front of a deep navy backdrop. Its screen shows a 'Community Playground' app scrolling through pink, yellow, blue and mint cards; the camera swings around to show the back, then a MacBook Pro appears beside it with a similar grid, and the shot ends on the closed laptop and phone side by side. Navy, grey, orange and pastel cards.

## How it's built
- three.js with GLTF iPhone 15 Pro Max and MacBook Pro models; live HTML-in-Canvas screen content; 15 s at 1920x1080.
- No variables; edit screen DOM, camera choreography and turntable in the 33 KB source.
- Includes a morphing glass lens effect and a 360 degree turntable.
- Needs WebGL and the bundled models at render time.

## Use it for
- Product review or unboxing intro with both devices.
- App promo showing the same UI on phone and laptop.
- Tech channel 'what we're covering' hero shot.
- Hardware accessory promos adapted by swapping screens.

## Avoid when
- Quick edits; render is heavy.
- Non-Apple device branding needs.

## Pairs with
- SFX: camera swoosh on each orbit, soft thunk as the laptop lands, subtle UI scroll ticks, low ambient pad.
- Looks: ios26-liquid-glass, macos-tahoe-liquid-glass, app-showcase
