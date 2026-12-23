---
slug: caption-camera-follow
name: Camera Follow Captions
category: Text & captions / Captions
kind: component
install: npx hyperframes add caption-camera-follow
duration_s: 9.0
aspect: fits host
tech: [gsap]
mood: [bold, kinetic, cinematic, dramatic]
energy: high
pace: fast
tags: [captions, camera, zoom-out, blur, typography, kinetic, gold, word-by-word]
---
## Look
White bold caps on near-black: each word arrives huge and sharp while the previous block shrinks and blurs away as the camera pulls back, so the sentence builds into a shrinking mass with gold highlight words (HTML, KEYFRAMES, CODE) glowing. Radial smear follows each camera move; old words stay readable but tiny in the corner. Black, white, gold.

## How it's built
- DOM + GSAP, 9 s; one sentence is laid out across a world much larger than the frame and a camera pulls back at a steady rate so each new word lands at the same size.
- Variables: accent (gold | green | blue | violet), framing (tight | standard | wide), smear (off | subtle | standard | heavy).
- Font: Helvetica Neue.
- Sample script hard-coded; adapt text and timings in the source.

## Use it for
- Hook or manifesto line where the sentence builds up on screen.
- Product tagline reveal with gold emphasis words.
- Cinematic opener with a spoken sentence.
- Trailer-style key statement.

## Avoid when
- Long sentences; the early words shrink to unreadable.
- Subtle, quiet videos.

## Pairs with
- SFX: deep whoosh per camera pull, short impact/thud as each word lands, rising riser across the build, bass hit on the gold keywords.
- Looks: caption-kinetic-slam, caption-editorial-emphasis, vfx-text-cursor
