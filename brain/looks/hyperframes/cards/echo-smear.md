---
slug: echo-smear
name: Echo Smear
category: Motion & effects / Effects
kind: component
install: npx hyperframes add echo-smear
duration_s: n/a
aspect: fits host
tech: []
mood: [stylised, energetic, motion-graphics, graphic]
energy: high
pace: fast
tags: [smear, echo, streak, motion-blur, kinetic-type, trail, after-effects, speed]
---
## Look
A black stage where a fluorescent mint-green slash/arrow shape whips across, dropping letters that bounce into place to spell 'HyperFrames' in a bold white rounded typeface; fast-moving letters stretch into streaks while slow ones stay sharp. The word ends settled with a small green arrow glyph beside it. White and mint on black.

## How it's built
- JS helper attachEchoSmear(targets, timeline, options): records each element's real trajectory (position, rotation, scale, opacity) then adds time-offset copies behind it in proportion to speed, combined by brightest pixel (After Effects Echo with Maximum operator).
- Call once after all tweens are defined and before registering window.__timelines; elements inside an <svg> are skipped (attach to the svg itself).
- Copies carry the element's resolved style, one shared class rule per element; no registered variables.
- Duration n/a; the preview is about 3s.

## Use it for
- Kinetic typography title with speed streaks
- Logo or word reveal with an energetic sweep
- Transition accents where an element whips across the screen
- Hype intros for tech/creative channels

## Avoid when
- Slow elegant moves - smear only appears at high speed
- Heavy scenes - extra copies cost render time

## Pairs with
- SFX: fast whoosh with a high-pitch swish for the streak, tiny bounce ticks as letters land, a punchy hit on the last letter.
- Looks: shutter-slam, motion-blur, hw-boil
