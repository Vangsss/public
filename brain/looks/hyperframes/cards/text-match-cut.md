---
slug: text-match-cut
name: Text Match Cut
category: Motion & effects / Effects
kind: component
install: npx hyperframes add text-match-cut
duration_s: 3
aspect: fits host
tech: [gsap]
mood: [sleek, editorial, techy]
energy: medium
pace: fast
tags: [match-cut, text-transition, kinetic-type, scale, tracking, title, swap, gsap]
---
## Look
White UI-style text on a deep navy-black backdrop with a blue glow at the bottom edge. One line ("Ship the update") morphs into another ("Watch it land") mid-move, swapping at the speed peak via scale-down, wide tracking or same-direction slide. The sheet shows four variants side by side; each is a single smooth move with no flash.

## How it's built
- GSAP timeline where both lines share one 85% easy-ease curve and hard-swap at peak velocity to hide the cut.
- Variables: `text_a`, `text_b`, `mode` (scale-down / tracking / slide), `sweep` (on), `background` (navy).
- Fonts not declared; default system sans.
- 3 s duration with the swap near the middle.

## Use it for
- Swap a problem statement for the solution in an explainer ("Before" to "After").
- Rotate taglines in a promo with tight, rhythmic pacing.
- Match-cut between two title lines across a hard beat of music.
- Kinetic subtitle moment in a motion-graphics reel.

## Avoid when
- Anything needing three or more lines; it is a two-state swap.

## Pairs with
- SFX: Whoosh peaking at the swap moment (~1.2 s); Tiny tick or snap on the hard cut.
- Looks: text-state-swap, type-match-cut
