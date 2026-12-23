---
slug: macos-tahoe-liquid-glass
name: macOS Tahoe Liquid Glass Desktop
category: Surfaces / HTML-in-Canvas
kind: block
install: npx hyperframes add macos-tahoe-liquid-glass
duration_s: 15.0
aspect: 16:9 1920x1080
tech: [canvas, gsap, three, webgl]
mood: [premium, glossy, cinematic, apple-like]
energy: medium
pace: slow
tags: [macos, tahoe, macbook, liquid-glass, 3d-device, three-js, desktop, camera-move]
---
## Look
A black 3D MacBook sits on a pale grey table before a blue-violet-amber blurred backdrop, its screen showing a pastel Golden Gate wallpaper, a glass menu bar, a frosted Finder window, a floating dock and a Messages notification top-right. The camera slowly dollies from a close front view back to a smaller, wider shot while glass elements gently shimmer. Soft pastel desktop inside a dark laptop on a cool grey stage.

## How it's built
- three.js WebGL scene with a GLTF MacBook and HTML-in-Canvas screen content; 15 s at 1920x1080.
- No variables; edit the DOM desktop (Finder, dock, wallpaper) and camera keyframes in the 55 KB source.
- Uses shaders for glass and the backdrop; needs WebGL at render time.
- Assets: wallpaper and icons bundled.

## Use it for
- macOS or Mac app review/intro with a hero laptop shot.
- Software launch teaser for Mac apps.
- B-roll of a Mac desktop behind voiceover.
- Showing a glass UI redesign in a design video.

## Avoid when
- Windows or Linux subjects.
- Quick turn jobs; heavy render.

## Pairs with
- SFX: soft room-tone bed, gentle glassy shimmer, iOS-style notification ping when Messages appears, subtle camera-move whoosh.
- Looks: ios26-liquid-glass, vfx-iphone-device, liquid-glass-notification
