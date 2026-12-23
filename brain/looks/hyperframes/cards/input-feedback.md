---
slug: input-feedback
name: Input Feedback
category: Motion & effects / Effects
kind: component
install: npx hyperframes add input-feedback
duration_s: n/a
aspect: fits host
tech: []
mood: [tactile, clear, ui, clean]
energy: medium
pace: fast
tags: [input, form, validation, success, error, shake, micro-interaction, email-field]
---
## Look
A white-ish page with an 'Email' label and a rounded input field containing 'mia@example.com', a small clear 'x' button and a green 'OK' chip, with green helper text 'Looks good.' beneath. The field fades/settles in, the chip pops, and the hint appears; the error variant would shake and turn red with an exclamation. Very light grey-white with green success accents.

## How it's built
- Plain HTML/CSS + JS with a GSAP recipe ('transitions.dev-inspired'); no tech tags and no declared duration.
- Variables: status valid|error (green vs red border/chip/hint), value 'mia@example.com', hint 'Looks good.' - the script writes text/state attributes the CSS keys off.
- Timeline shakes the shell and pops the chip; edit state to produce an error shake.
- Component is small - place it in a larger form scene.

## Use it for
- Form-validation moments in product or UX videos (valid/invalid email)
- Signup flow demos showing feedback states
- Showing why an error is helpful in a UX talk
- Micro-interaction pack for a design reel

## Avoid when
- Entire scenes - it is a single field
- If you need a long hold with movement

## Pairs with
- SFX: soft key taps when text appears, ping/ding for success, buzzer-like low thud or short error tone for the shake, small pop for the chip.
- Looks: signup-flow, micro-transitions, press-ripple
