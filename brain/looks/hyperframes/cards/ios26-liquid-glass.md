---
slug: ios26-liquid-glass
name: iOS 26 Liquid Glass Home Screen
category: Surfaces / HTML-in-Canvas
kind: block
install: npx hyperframes add ios26-liquid-glass
duration_s: 15.0
aspect: 16:9 1920x1080
tech: [canvas, gsap, three, webgl]
mood: [premium, glossy, futuristic, apple-like]
energy: medium
pace: medium
tags: [ios26, liquid-glass, iphone, 3d-device, home-screen, three-js, shader, notifications]
---
## Look
A 3D iPhone standing upright on a pale grey surface in front of a vibrant blue/violet/black blurred wallpaper. The black home screen shows frosted white glass app icons (Books, Files, Slack, Gmail, X, ChatGPT and more) with a glassy dock; at the top, frosted liquid-glass notification bars stack and drop down onto the screen, wobbling slightly. The phone has a thin red-orange rim light. Bright, glossy, blue and violet.

## How it's built
- three.js + WebGL with a GLTF phone model, a shader wallpaper and HTML-in-Canvas for the screen; 15 s at 1920x1080.
- No variables; edit the DOM home screen, icons and notification text in the 49 KB source.
- App icons are image assets (assets/icons/*.jpg).
- Needs WebGL and a GLB model supplied by the block.

## Use it for
- Apple/iOS tutorial or review intro with a hero phone.
- Showing new iOS 26 liquid-glass design in a tech video.
- App-promo that shows notifications dropping on a home screen.
- Phone mockup scene before a UI walkthrough.

## Avoid when
- Tight deadlines; heavy render.
- Non-Apple branding or non-phone content.

## Pairs with
- SFX: glass-tink taps for each icon, soft liquid drip/whoosh as notifications drop, iOS notification ping, low ambient bed.
- Looks: vfx-iphone-device, liquid-glass-notification, liquid-glass-widgets
