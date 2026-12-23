---
slug: panel-reveal
name: Panel Reveal
category: Motion & effects / Effects
kind: component
install: npx hyperframes add panel-reveal
duration_s: n/a
aspect: fits host
tech: []
mood: [clean, minimal, modern, tactile]
energy: low
pace: medium
tags: [panel, accordion, expand, height-reveal, card, fade, tokens, ui]
---
## Look
A near-white page with a single white rounded card titled 'Motion tokens' (bold). It starts as just the header pill, then expands downward in height as two lines fade in ('Duration 420ms', 'Easing power3.out') and holds. Very quiet; white card on #f7f7f7 with soft shadow and dark/grey text.

## How it's built
- Plain HTML/CSS + JS with a GSAP recipe ('transitions.dev-inspired'); the timeline drives one 'open' value 0 to 1.
- Variables: title 'Motion tokens', width narrow|standard|wide (280/360/480px), tone paper|ink (ink is inverted for dark frames), reveal fade (and others).
- No tech tag, duration n/a (~3s in preview).
- Height expansion plus content fade is the whole effect.

## Use it for
- Revealing details or specs on a card (settings, tips, pricing notes)
- Accordion-style explanation in a UI tutorial
- Lower-third style info panel that unfolds
- Pairing with a cursor click to open a section

## Avoid when
- Dramatic or high-energy transitions
- When many panels need to coordinate

## Pairs with
- SFX: soft paper-slide/air sound as it unfolds, tiny tick as text fades in, subtle UI click on open.
- Looks: micro-transitions, drift-hold, cursor-context-menu
