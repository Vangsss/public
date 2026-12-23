---
slug: number-wheel
name: Number Wheel
category: Motion & effects / Motion Primitives
kind: component
install: npx hyperframes add number-wheel
duration_s: n/a
aspect: fits host
tech: []
mood: [bold, scoreboard, energetic]
energy: medium
pace: medium
tags: [odometer, counter, digits, roll, scoreboard, github-stars, metrics, rolling]
---
## Look
On a dark green background the mint caps label "GITHUB STARS" sits above huge white digits that start at 00000 and roll vertically, each column clipped like an odometer, until they land on 30222. Columns lock in one after another and then hold.

## How it's built
- Rolling digit columns made of clipped stacks translated by GSAP; multiple spins possible.
- Variables: `spin` (single), `spacing` (standard), `tone` (inherit).
- Accent mint green #34d399; no fonts declared.
- No fixed duration.

## Use it for
- Subscriber/follower milestone reveal.
- Revenue or view-count reveal in a recap video.
- Scoreboard beat in a sports or gaming edit.
- Price roll in a product ad.

## Avoid when
- Decimals or text-heavy values; it expects digits.

## Pairs with
- SFX: Mechanical odometer rattle and ticks, final chunky lock-in thunk.
- Looks: count-up, slot-machine-roll
