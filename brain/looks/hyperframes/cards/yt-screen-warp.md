---
slug: yt-screen-warp
name: On-Screen Display Effect
category: Surfaces / Texture
kind: component
install: npx hyperframes add yt-screen-warp
duration_s: 4.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [techy, moody, physical, subtle]
energy: low
pace: slow
tags: [screen-warp, display, crt, overlay, vignette, scanlines, 3d-perspective, on-screen]
---
## Look
A dark slate frame with a slightly tilted grey panel (a mock monitor) reading 'on screen' in white. The panel fades up from dim to brighter, then sits with subtle perspective warp, vignette, grid, scanline and light sheen so it reads like a physical display. Dark charcoal background with mid-grey panel.

## How it's built
- DOM + GSAP, 4 s at 1920x1080, Inter; a wrapper class that applies 3D warp to any footage plus overlay layers (grid, scanline, vignette, sheen).
- No variables; wrap your own clip in the warp class and tune the CSS values.
- Overlay layers are decorative and independent of the footage.
- Component ships a demo text 'on screen'.

## Use it for
- Making screen recordings or footage look like they are on a physical monitor.
- B-roll with a 'playing on a screen' framing.
- Retro-tech or hacker intros.
- Product shots where footage sits inside a device-like panel.

## Avoid when
- Footage that must stay flat and crisp.
- Projects where text on the warped surface needs to be sharp.

## Pairs with
- SFX: CRT power-on hum and a soft click as the panel lights up, subtle electric buzz.
- Looks: filmed-screen, yt-lcd-background, oscilloscope-trace
