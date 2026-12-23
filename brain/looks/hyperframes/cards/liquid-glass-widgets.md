---
slug: liquid-glass-widgets
name: Liquid Glass Widgets
category: Surfaces / HTML-in-Canvas
kind: block
install: npx hyperframes add liquid-glass-widgets
duration_s: 8.0
aspect: 16:9 1920x1080
tech: [canvas, gsap, three, webgl]
mood: [sleek, premium, glossy, techy]
energy: low
pace: medium
tags: [liquid-glass, widgets, stat-cards, pill-chips, dashboard, three-js, glass, dark]
---
## Look
On a pure black frame, frosted dark-glass stat tiles (Temperature 21 to 25, Battery 87 to 91% with a green bar, Steps ring 8.2K to 9.1K in blue-violet) sit top-left, status pills (Connected, Bluetooth, Focus) below, and a larger showcase panel on the right titled 'Preview pipeline' with a logo and a green progress bar that finishes at 'Preview ready'. Numbers tick up, the whole set then slides out of frame. The listing promises an aurora shader background but the sampled frames show only black.

## How it's built
- three.js + WebGL with HTML-in-Canvas glass cards over a shader; Inter font; 8 s at 1920x1080.
- No variables; edit widget text, values and layout in the 28 KB source.
- Counters and progress bars animate on the GSAP timeline.
- Needs WebGL at render time.

## Use it for
- Dashboard or system-status widgets in a tech product teaser.
- Wearable/health app promos with stat tiles.
- Showcasing a 'pipeline' or build status in a dev-tool video.
- Futuristic HUD-style cards over footage with screen blend.

## Avoid when
- Needing visible background colour; verify the aurora actually renders in your pass.
- Small text on mobile.

## Pairs with
- SFX: soft glassy ticks as numbers climb, low whoosh when the panel enters, light success chime at 'Preview ready'.
- Looks: liquid-glass-notification, ios26-liquid-glass, vfx-liquid-glass
