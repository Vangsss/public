---
slug: vfx-liquid-background
name: Liquid Background
category: Surfaces / HTML-in-Canvas
kind: block
install: npx hyperframes add vfx-liquid-background
duration_s: 12.0
aspect: 16:9 1920x1080
tech: [canvas, gsap, three, webgl]
mood: [dark, fluid, techy, subtle]
energy: medium
pace: slow
tags: [liquid, ripple, wave, webgl, three-js, dashboard, perspective, background]
---
## Look
HTML content (a dark fintech dashboard with a large balance $2,847,391.24, green up-percentage chip and a violet area chart; later a Twitter-like post feed) floats over a rippling liquid surface, so the whole page wobbles and tilts as if on water. Camera framing is tight and slightly rotated, with the content swimming softly. Near-black navy with violet chart and green/red numbers.

## How it's built
- three.js subdivided plane with vertex displacement; the HTML is a live texture (HTML-in-Canvas); 12 s at 1920x1080.
- No variables; edit the HTML scenes, wave amplitude and camera in the 45 KB source.
- Includes SVG icons; needs WebGL at render time.
- Text can warp, so keep font size large.

## Use it for
- Fintech or crypto dashboard teaser with a fluid feel.
- Transition between two UI screens through a ripple.
- Showcasing a social feed with a dreamy wobble.
- Abstract-title background with UI-style content.

## Avoid when
- Small UI text; the ripple makes it hard to read.
- Precise, clean product walkthroughs.

## Pairs with
- SFX: low watery sub-bass swell, soft ripple/droplet blips, airy whoosh between scenes.
- Looks: cosmic-orb, soft-blob-touch, goo
