---
slug: slot-machine-roll
name: Slot Machine Roll
category: Motion & effects / Motion Primitives
kind: component
install: npx hyperframes add slot-machine-roll
duration_s: n/a
aspect: fits host
tech: []
mood: [playful, arcade, bold]
energy: medium
pace: fast
tags: [slot-machine, reel, roll, code, characters, randomizer, gambling-style, reveal]
---
## Look
A white card on light grey labelled "SLOT MACHINE ROLL" shows "000" in heavy mono; each character reel scrolls vertically and lands on "A7K" in sequence. It stops dead after landing.

## How it's built
- Vertical reels built from stacked character strips, translated by GSAP with per-reel timing.
- Variables: `result` (A7K), `direction` (up), `size` (standard), `tone` (ink).
- No assets; default monospace-ish face.
- No fixed duration.

## Use it for
- Reveal a coupon or promo code in a giveaway.
- Random pick of a winner name or number.
- Version/ID reveal in a tech video.
- Playful "spin the wheel" parody segment.

## Avoid when
- Gambling-adjacent audiences or regulated promo contexts.

## Pairs with
- SFX: Reel whirr then staggered click-stops, jackpot ding on final reel.
- Looks: number-wheel, top-down-letters
