---
slug: vfx-portal
name: Portal
category: Surfaces / HTML-in-Canvas
kind: block
install: npx hyperframes add vfx-portal
duration_s: 10.0
aspect: 16:9 1920x1080
tech: [canvas, gsap, three, webgl]
mood: [bold, dramatic, smooth, modern]
energy: high
pace: fast
tags: [portal, wipe, transition, light-to-dark, shader, three-js, webpage, reveal]
---
## Look
A bright white SaaS landing page ('Write HTML Render Video', purple Start Creating button, four feature cards) gets a swirling ink-black ball erupting from the button, which expands into a huge dark circle with glitchy chromatic edges until the whole page becomes the dark-mode version. Ends on a calm black page with purple accent. White to black via a portal wipe.

## How it's built
- three.js WebGL shader portal mask with chromatic aberration; Inter; 10 s at 1920x1080.
- No variables; edit the two HTML themes (light and dark) and the origin point in the 28 KB source.
- Portal grows from the button position, revealing the alternate theme behind it.
- Needs WebGL at render time.

## Use it for
- Light/dark mode switch reveal in a web-app promo.
- Transition between 'before' and 'after' page states.
- Dramatic scene change in a tech explainer.
- Brand reveal: dull old site to new site.

## Avoid when
- Non-web content; designed around a page-like scene.
- Gentle, calm cuts.

## Pairs with
- SFX: low riser into a swell, deep whoosh/boom as the black ball erupts, glitchy digital crackle on the expanding edge, ambient dark pad after.
- Looks: vfx-shatter, camera-dolly-zoom, gallery-tunnel
