---
slug: drift-hold
name: Drift Hold
category: Motion & effects / Camera
kind: component
install: npx hyperframes add drift-hold
duration_s: 4.0
aspect: fits host
tech: [gsap]
mood: [calm, ambient, premium, subtle]
energy: low
pace: slow
tags: [ambient, hold, breathing, loop, idle-motion, card, light-sweep, subtle]
---
## Look
A dark near-black scene with a soft navy vignette and a centred slate-blue card reading 'Quiet momentum' (the registered default text is 'Always alive'). The card rotates by less than a degree, scales in a slow breathing cycle and gets a faint light sweep; in the contact sheet the differences are barely perceptible, which is the point. No entrance or exit.

## How it's built
- DOM + GSAP; sub-degree rotation, scale breathing and a light sweep, each following exactly one complete sine cycle across the mount duration.
- Variables: text 'Always alive', intensity whisper|standard.
- Envelope: IN 0s, HOLD = whole duration, OUT 0s; pose at t=0 equals t=duration so it loops seamlessly.
- Mount contract: #root fills the host and sets the container-query basis, so it scales with the host.

## Use it for
- Keeping a static title card or stat slide subtly alive during a long voiceover
- Seamless looping background for a lyric or podcast waveform
- Holding a screenshot or pull-quote for 5-10 seconds without feeling frozen
- Under-text hold between data beats

## Avoid when
- You need visible motion - it is deliberately almost invisible
- Dynamic hooks

## Pairs with
- SFX: very quiet room tone / low pad, optional faint air shimmer on the light sweep, no hard hits.
- Looks: push-in, focus-rack, panel-reveal
