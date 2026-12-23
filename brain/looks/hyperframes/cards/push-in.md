---
slug: push-in
name: Push In
category: Motion & effects / Camera
kind: component
install: npx hyperframes add push-in
duration_s: 4.0
aspect: fits host
tech: [gsap]
mood: [cinematic, calm, focused, dramatic]
energy: low
pace: slow
tags: [push-in, dolly, headline, vignette, slow-zoom, camera, title, emphasis]
---
## Look
A dark rounded stage with a soft indigo-blue vignette glow and a single bold white headline ('Look closer', default 'Focus') centred. The whole stage slowly scales up in one continuous creep while the text gains presence; at the end the text gently brightens/fades. Monochrome navy-black with white type, nothing else moves.

## How it's built
- DOM + GSAP; one slow camera push of the full stage plus a vignette.
- Variables: text 'Focus', intensity subtle|standard|bold (final scale 1.08/1.12/1.18).
- Envelope: fixed 0.80s IN, elastic HOLD (linear creep), 0.65s OUT fade; 4.0s default.
- Hold stretches with duration so travel happens more slowly rather than being time-scaled.

## Use it for
- Slow dramatic push on a key statement or quote
- Chapter or section title with weight
- Emphasis on a thesis line during a voiceover
- Trailer-style text beat

## Avoid when
- Fast, punchy social edits
- Busy slides - it is for single headlines

## Pairs with
- SFX: deep cinematic drone riser under the push, subtle whoosh at the start, low impact or sub hit if text locks, quiet fade tail.
- Looks: pull-back-reveal, drift-hold, camera-shake
