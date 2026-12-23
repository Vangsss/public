---
slug: press-ripple
name: Press Ripple
category: Cursors / -
kind: component
install: npx hyperframes add press-ripple
duration_s: 2.4
aspect: fits host
tech: [gsap]
mood: [minimal, tactile, product, calm]
energy: low
pace: medium
tags: [button-press, click-ripple, cta, save, confirmation, cursor, check, micro-interaction]
---
## Look
A single white pill 'Save changes' sits centred on flat light grey. A small cursor decelerates in from off-stage, lands a few px off-centre, the pill and cursor compress together, two click rings grow, the label swaps to a blue check plus 'Saved', and the cursor exits while the confirmed state holds. Extremely sparse, almost no colour apart from the blue check.

## How it's built
- DOM + GSAP primitive; the pill is a slot (data-slot='target') - replace its children to press anything else; wrapper flips data-state idle to pressed.
- Variables: label 'Get started', done_label 'Saved', target_x/y 50/50, press_at 0.9s, cursor light|dark.
- 2.4s: power3.out arrival, press at ~0.9s, check state holds.
- Great single-purpose payoff beat.

## Use it for
- CTA press at the end of a product demo (Subscribe, Start free trial, Get started)
- Quick 'one click and done' proof point
- Transition trigger: press, then cut to the next scene
- Sponsor-segment closing beat

## Avoid when
- Scenes needing lots of surrounding UI context
- When you want an energetic, exaggerated press

## Pairs with
- SFX: light mouse click, soft ripple pop, tiny success chime with the check, quiet room tone.
- Looks: oversized-cursor, dart-cursor, micro-transitions
