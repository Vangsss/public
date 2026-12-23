---
slug: yt-lcd-background
name: Scanline Board Background
category: Surfaces / Texture
kind: block
install: npx hyperframes add yt-lcd-background
duration_s: 10.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [clean, retro, typographic, calm]
energy: low
pace: slow
tags: [lcd, scanlines, paper-board, pixel-grid, grain, title-card, background, chromatic]
---
## Look
A light off-white paper board with faint horizontal scanlines and fine grain. Black heavy sans text 'yt-lcd' with a tiny caps line 'BACKGROUND 01' blur-focuses in from a soft, chromatic-fringed state, sharpens, and sits still with a slight scan drift. Warm grey-white, near-black text, tiny cyan/red fringing on the title.

## How it's built
- DOM + GSAP, 10 s at 1920x1080; no fonts or libraries beyond GSAP.
- No variables; edit the display text and sub-label in the source; optional pixel grid.
- Layers: scanlines with slow drift, static grain, blur-focus entrance, chromatic-fringe title.
- Text is placeholder; swap with your title.

## Use it for
- Clean title card for a YouTube section or chapter.
- Background for quotes with a subtle LCD/print feel.
- Intro slate for a tech channel.
- Neutral text plate to overlay narration.

## Avoid when
- Dark or loud designs.
- Complex content; it is a quiet text plate.

## Pairs with
- SFX: soft whoosh or focus-pull blip on the entrance, faint CRT/LCD hum, light click when text locks.
- Looks: grain-overlay, yt-screen-warp, caption-editorial-emphasis
