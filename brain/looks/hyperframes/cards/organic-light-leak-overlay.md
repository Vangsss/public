---
slug: organic-light-leak-overlay
name: Organic Light Leak Overlay
category: Transitions / CSS Transitions
kind: block
install: npx hyperframes add organic-light-leak-overlay
duration_s: 4
aspect: 16:9 1920x1080 overlay (composites over footage)
tech: [gsap]
mood: [warm, nostalgic, filmic, dreamy, romantic]
energy: low
pace: slow
tags: [light-leak, overlay, film, warm, nostalgia, memory, screen-blend, transition, css-only]
---
## Look
A warm amber-pink-orange glow bleeds in from the left and top of a talking-head shot (woman at a desk), washes across the frame to a peak in the middle frames, then recedes, leaving the footage nearly clean at the end. The leak is soft and out-of-focus, with the person still visible through it.

## How it's built
- Pure CSS shapes with blur (2-4 vmin) and mix-blend-mode: screen, animated by a finite GSAP timeline over 4 s.
- Reads the host's data-duration, so it scales to your clip length.
- Put it on a track above footage, no asset needed.
- Not WebGL, so cheap to render; sheet shows it over a stock interview clip.

## Use it for
- Memory or flashback beat in a vlog or documentary.
- Soft transition between two travel clips.
- Intro or outro warmth on a talking-head shot.
- Wedding, lifestyle or music-video look.

## Avoid when
- Cold, corporate or dark thriller grades.
- When you need an obvious cut cover; it is subtle.

## Pairs with
- SFX: Soft airy swell or reversed cymbal as the leak builds; Warm pad swell; Subtle shimmer on the peak.
- Looks: light-leak, transitions-light
