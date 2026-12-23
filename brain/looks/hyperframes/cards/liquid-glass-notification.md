---
slug: liquid-glass-notification
name: Liquid Glass Notification
category: Surfaces / HTML-in-Canvas
kind: block
install: npx hyperframes add liquid-glass-notification
duration_s: 8.0
aspect: 16:9 1920x1080
tech: [canvas, gsap, three, webgl]
mood: [vibrant, glossy, modern, fluid]
energy: medium
pace: medium
tags: [liquid-glass, notification, aurora, shader, three-js, glass-card, colourful, ios]
---
## Look
A full-frame flowing aurora shader in electric blue, orange, hot pink, violet and teal, with slow marbled bands. At the top-right two small frosted-glass notification cards sit: a HyperFrames 'Render complete' card with a progress line and a purple 'Messages' card with action buttons, each text-tiny relative to frame. The background keeps morphing while the cards appear in sequence. Vivid gradient with small white UI.

## How it's built
- three.js WebGL with a shader background and HTML-in-Canvas glass cards; Inter; 8 s at 1920x1080.
- No variables; edit notification content and card layout in the 19 KB source.
- Aurora colours are baked into the shader (cyan, pink, violet, green).
- Needs WebGL at render time.

## Use it for
- Product UI intro with premium glass cards on a vivid background.
- Feature announcement for an Apple-like OS update.
- App store or SaaS hero that shows live notifications.
- Backdrop for a title with a few glass cards floating in.

## Avoid when
- Cards are small; make bigger for mobile.
- Subdued or corporate looks; background is very saturated.

## Pairs with
- SFX: liquid pop/bubble tick as each card appears, glassy shimmer sweep, soft chime like an iOS notification.
- Looks: ios26-liquid-glass, liquid-glass-widgets, vfx-liquid-glass
