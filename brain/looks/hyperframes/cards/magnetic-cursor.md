---
slug: magnetic-cursor
name: Magnetic Cursor
category: Cursors / -
kind: component
install: npx hyperframes add magnetic-cursor
duration_s: 3.6
aspect: fits host
tech: []
mood: [tactile, premium, clean, product]
energy: low
pace: medium
tags: [magnetic, hover, toolbar, tablet-pointer, morph, editor, button, micro-interaction]
---
## Look
A white 'Launch notes, week 38' document card with a floating rich-text toolbar (B, I, U, link, list, image) on pale grey. A small translucent grey dot glides along the toolbar, is pulled into a button and morphs into its rounded hover plate while the icon leans toward it, presses (plate squashes, icon turns blue), then leaves as a dot. Soft greys and one blue accent; subtle, Apple tablet-pointer feel.

## How it's built
- DOM sub-composition; toolbar is drawn inside #root.
- Variables: accent '#3b82f6', tone light|dark, visits '0,3' (button indexes 0-5), press 2 (which visit presses).
- Pointer morph/lean is computed from distance so plates swell slightly - a physical hover feel.
- 3.6s envelope; the dot never appears as an arrow.

## Use it for
- iPad/Apple-style editing app features in a promo
- UX design showcase of micro-interactions
- Tool/editor tutorial pointing at toolbar buttons
- Dev or design portfolio reel

## Avoid when
- Fast-cut edits - it is quiet and small
- Anything needing a recognisable mouse arrow

## Pairs with
- SFX: very soft hover ticks as plates form, a gentle click when pressed, subtle airy whoosh while the dot travels.
- Looks: press-ripple, micro-transitions, magnetic-cursor
