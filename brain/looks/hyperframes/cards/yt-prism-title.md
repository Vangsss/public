---
slug: yt-prism-title
name: Chromatic Fringe Title
category: Text & captions / Typography & Text
kind: block
install: npx hyperframes add yt-prism-title
duration_s: 6
aspect: 16:9 1920x1080
tech: [gsap]
mood: [cool, bright, stylised, youtube, fresh]
energy: medium
pace: medium
tags: [title, chromatic-fringe, prism, blur-focus, perspective, transparent, youtube, display, rgb-split]
---
## Look
Teal (#35c8d9) bold sans display title ('yt-prism') on a transparent root (white in the sheet). It enters from a heavy blur to focus, develops a thin red (#ff2a4d) and blue (#2a7fff) edge fringe that settles then gently breathes, with a slight perspective bow and slow scale drift for the 6 s; it blurs out at the end.

## How it's built
- DOM + GSAP, 6 s, 1920x1080 on a transparent root so it layers over video.
- Blur-focus entrance over ~2.4x the entrance time; fringe copies and perspective bow; exit blur(12px) fade.
- CONFIG object in the HTML sets text, colours, blur and timing; no declared variables.
- Palette #35c8d9 / #ff2a4d / #2a7fff / #0f7d8a.

## Use it for
- YouTube-style channel or episode title over a footage intro.
- Overlay title on top of B-roll in a vlog or travel video.
- Product feature name with a gentle chromatic edge.
- Section title in a colourful, youthful edit.

## Avoid when
- Serious corporate content.
- Small body text; this is a display effect.

## Pairs with
- SFX: Airy whoosh as focus resolves; Soft glassy shimmer during the breathing fringe; Quiet exit swish.
- Looks: rgb-glitch-text, tracking-in
