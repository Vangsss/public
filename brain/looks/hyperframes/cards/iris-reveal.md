---
slug: iris-reveal
name: Iris Reveal
category: Motion & effects / Effects
kind: component
install: npx hyperframes add iris-reveal
duration_s: 3.5
aspect: fits host
tech: [gsap]
mood: [classic, cinematic, clean, focused]
energy: medium
pace: medium
tags: [iris, circle-reveal, clip-path, transition, before-after, grayscale-to-colour, slots, reveal]
---
## Look
A dim, desaturated grey wireframe card on near-black. A circular iris opens from the centre (a small bright green-blue ring appears on the card first) and expands, turning the scene into full colour: a rich green-to-navy gradient with a green-lined card and a bright blue title bar. A thin accent rim rides the iris edge, then it holds on the revealed state. Greys to emerald, navy, blue.

## How it's built
- DOM + GSAP; circle clip-path only (no masks/dashes); both ends of the opening tween are authored via a seeded proxy so seeks are deterministic both ways.
- Variables: iris_x/iris_y 50/50 (origin %), open_at 0.35s, register color (classic dims/desaturates the before state) , accent green, exit none.
- Two slots [data-slot="before"] and [data-slot="after"] with token-styled defaults.
- 3.5s default.

## Use it for
- Opening from a focus point: reveal the finished result from a before state
- Spotlight on a person/object then reveal the scene
- Retro cartoon-style transition into a title
- Product 'switch on' moment (grey to colour)

## Avoid when
- Fast cuts or high-frequency transitions
- If you need a hard-edged geometric wipe instead

## Pairs with
- SFX: airy swell/riser as the circle opens, soft whoosh at the peak, bright pop/chime when full colour lands, optional mechanical iris click.
- Looks: before-after-wipe, curtain-reveal, match-cut
