---
slug: shutter-slam
name: Shutter Slam
category: Motion & effects / Effects
kind: component
install: npx hyperframes add shutter-slam
duration_s: 6.0
aspect: fits host
tech: [gsap]
mood: [punchy, bold, kinetic, modern]
energy: high
pace: fast
tags: [kinetic-type, slam, motion-blur, word-reveal, 3d-spin, shutter, title, impact]
---
## Look
A big bold mint-green word 'MOTION' on black. It is thrown through six beats under strong shutter blur: slides in horizontally with heavy smear, slams in from above, punches to oversized scale (letters clipped at the frame edges), snaps back, then spins through a full turn about each axis with ghosted trails. Mint green (#71f5a7) on near-black; frames show streaked, doubled and blurred letters mid-move and the clean word between beats.

## How it's built
- DOM + GSAP with the shutter-blur model of the motion-blur primitive: every frame integrated over the camera shutter.
- Variables: text 'MOTION', accent green|blue|violet, blur shutter|none, cues (six comma-separated seconds for each beat), exit none|fade|up.
- Beats: two translate slams (0.3s each), a scale punch, then a full turn about each axis (0.6s each, 0.73s for Z) = about 5.97s at the authored rhythm; elastic HOLD after; 6.0s default.
- Beats are measured off an After Effects export, so the eases are tuned - override cues to sync to music.

## Use it for
- Hype title/word slam in a trailer or hook
- Kinetic text on a beat-driven intro
- Channel-name bumper
- Punchline emphasis in a high-energy edit

## Avoid when
- Calm, subtle, or corporate content
- Long sentences - it is built for one word

## Pairs with
- SFX: hard whoosh + bass hit on each slam, riser into the scale punch, whirring spin whoosh for each 3D turn, sub-boom to land.
- Looks: motion-blur, echo-smear, camera-shake
