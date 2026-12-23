---
slug: rack-focus
name: Rack Focus
category: Showcases / -
kind: block
install: npx hyperframes add rack-focus
duration_s: 6.0
aspect: 16:9 1920x1080
tech: [canvas, gsap, webgl]
mood: [cinematic, dreamy, premium, moody]
energy: medium
pace: slow
tags: [rack-focus, bokeh, depth-of-field, webgl, shader, lens, cinematic, focus-pull]
---
## Look
A black frame filled with hard-edged hexagonal bokeh discs in warm amber, white and pale blue that sharpen into dotted lettering and light points. Starting heavily defocused with glowing overlapping discs and a thin arc line, the focal plane then travels so the near subject resolves as crisp white dots while far lights stay as large soft-edged yellow bokeh. Cat's-eye clipping stretches discs toward the corners.

## How it's built
- WebGL shader on canvas with GSAP driving the focal plane; 6 s at 1920x1080.
- Variables: nearfocus (1.2), farfocus (80), focallength (85), aperture (1.8), blades (6), catseye (0.62) and more.
- Needs content at two clearly different depths to read; the demo uses light points.
- Renders only where WebGL is available.

## Use it for
- Cinematic title or logo reveal where text resolves out of bokeh.
- Night-city / party / festive intro with glowing lights.
- Transition between two shots using focus defocus.
- Atmospheric opener for a music video or product teaser.

## Avoid when
- Flat, low-contrast content; the effect needs depth separation.
- Tight brand-safe corporate pieces.

## Pairs with
- SFX: low sub swell with a shimmering pad as focus pulls, soft airy whoosh, a clean glass ping as the subject locks in focus.
- Looks: vfx-anamorphic-flare, camera-dolly-zoom, cosmic-orb
