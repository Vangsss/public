---
slug: gooey-split
name: Gooey Split
category: Blocks / -
kind: block
install: npx hyperframes add gooey-split
duration_s: 4.7
aspect: 16:9 1920x1080
tech: [gsap]
mood: [playful, clever, bold, punchy]
energy: medium
pace: medium
tags: [logo, metaball, gooey, dots, menu, svg-filter, motion-blur, loop]
---
## Look
Saturated yellow field with a small dark rounded tile in the centre holding one black dot. The dot splits into three dots with a gooey neck, the dots spin into a swirl-mark logo under directional motion blur, then break back into a vertical three-dot menu and merge into one dot again.

## How it's built
- DOM/SVG + GSAP (power1.inOut). The goo is an SVG blur-and-threshold filter on the dots; shutter motion blur is integrated along each part's real trajectory for sharper, truer blur.
- Palette from two colours: background #f9da41 and ink #1c180f; 4.7 s long.
- No exposed variables; swap the swirl shape for your own mark in the SVG.
- Seek-safe: frames render from time alone.

## Use it for
- Logo morph sting for an app or SaaS brand (menu icon to mark)
- Transition between UI-themed segments
- Opening dot reveal for a creator channel with a minimal mark
- App-store or Shorts ad where an icon 'transforms' into the logo

## Avoid when
- Brands whose mark does not fit a spinning swirl without recutting the SVG
- Slow, serious pieces

## Pairs with
- SFX: liquid blip/bloop as the dot splits (~0.5 s), spinning whoosh for the shutter blur, pop/click when it forms the logo, wet-merge thud at the end.
- Looks: logo-outro (longer brand close), yt-logo-intro.
