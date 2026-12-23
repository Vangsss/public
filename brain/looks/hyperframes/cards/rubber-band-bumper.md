---
slug: rubber-band-bumper
name: Rubber Band Bumper
category: Motion & effects / Effects
kind: component
install: npx hyperframes add rubber-band-bumper
duration_s: 2.5
aspect: fits host
tech: [gsap]
mood: [tactile, premium, dark, tense]
energy: medium
pace: medium
tags: [rubber-band, elastic, transition, tension, release, overshoot, scene-change, bumper]
---
## Look
A dark navy rounded panel reading 'CURRENT / Hold the tension / Each pull travels less as resistance builds.' sits slightly off-centre; it is pulled leftward in five decreasing steps with two glowing violet bands at the edge visibly stretching. After a still beat it snaps away with overshoot and the incoming panel 'NEXT / Clean release / The incoming scene settles behind the snap.' settles in with a soft purple glow. Navy and violet, white type.

## How it's built
- DOM + GSAP; the outgoing panel moves in five equal pull beats with decreasing displacement, holds at max tension, then releases past the chosen edge with overshoot.
- Variables: direction up|left (exit direction), accent green|blue|violet (tension colour).
- Envelope: IN 1.25s, elastic HOLD (stillness at max tension), OUT 0.95s (overshoot release + incoming settle); 2.5s default; never timeScale.
- Compresses IN/OUT together if shorter than 2.2s.

## Use it for
- Tension/release scene transitions between two ideas ('before the fix / after')
- Bumper between segments in a tech or productivity video
- Building anticipation before a reveal
- UI-like card swap with a physical feel

## Avoid when
- Quick cut-heavy edits
- Warm or casual brands

## Pairs with
- SFX: stretchy rubber-band creaks and rising tension tone on each pull, hold silence, sharp snap/whip on release, soft settle thud.
- Looks: cut-the-curve, match-cut, directional-wipe
