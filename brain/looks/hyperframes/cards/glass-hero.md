---
slug: glass-hero
name: Glass Hero
category: 3D / 3D objects
kind: block
install: npx hyperframes add glass-hero
duration_s: 5.0
aspect: 16:9 1920x1080
tech: [canvas, gsap, three, webgl]
mood: [premium, clean, modern, calm]
energy: low
pace: slow
tags: [hero, glass, lens, headline, refraction, product, dark, webgl]
---
## Look
Black background with giant off-white bold headline 'CLARITY'. A clear glass lens rises from the bottom of the frame and settles over the word 'CLARITY', refracting and splitting the letters through it; the lens keeps turning slowly. A small grey subline 'See every detail, nothing in the way.' fades in below.

## How it's built
- three.js transmission-glass shape over a DOM headline, driven by a GSAP timeline (power2.out); the lens keeps rotating for the whole hold.
- Variables: headline='CLARITY', subline, shape=lens, glass_tint=#cfe9ff, type_color=#f4efe4, background=#0b0b0c.
- Font GH Caption; 5 s, lens in by ~1.5 s.
- Short, wide headline works best.

## Use it for
- Hero shot for a product video promising clarity, focus or transparency
- Intro to an optics, photography, or UI design video
- Landing-page style pitch video with one huge word
- Section opener in a keynote-style recap

## Avoid when
- Busy backgrounds; it needs a clean black field
- Headlines longer than ~10 characters

## Pairs with
- SFX: soft glass glide/whoosh as the lens rises (~0.3-1 s), subtle glassy ring on the settle, light airy shimmer pad underneath, quiet UI tick on the subline.
- Looks: follows code-slice-hero or precedes extruded-logo.
