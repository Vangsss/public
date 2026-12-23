---
slug: physical-exit
name: Physical Exit
category: Motion Scenes / -
kind: component
install: npx hyperframes add physical-exit
duration_s: 3
aspect: fits host
tech: [gsap]
mood: [kinetic, physical, decisive]
energy: high
pace: fast
tags: [exit, toss, drop, slide, momentum, card, outro, rotation]
---
## Look
A white card reading "See you" with a purple left edge sits on a dark panel, then leaves the frame with physical momentum: sliding out to the right while tilting. It does not fade; it ends fully off-screen. Modes are toss, drop, or slide.

## How it's built
- GSAP with acceleration and rotation carried through the final offscreen pose.
- Variables: `mode` (toss), `text` (Later), `accent` (green).
- No assets.
- 3 s.

## Use it for
- Dismiss a topic or card in an explainer ("Later").
- Exit for a lower third or sticker.
- Playful goodbye at the end of a segment.
- Clear stage before the next scene.

## Avoid when
- Calm exits; opacity fades suit them better.

## Pairs with
- SFX: Whoosh with a doppler out and a small clatter or tick as it leaves.
- Looks: pendulum-swing, whip-pan-cut
