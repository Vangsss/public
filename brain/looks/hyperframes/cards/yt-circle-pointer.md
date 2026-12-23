---
slug: yt-circle-pointer
name: Pointer Circle + Countdown
category: Motion & effects / Effects
kind: component
install: npx hyperframes add yt-circle-pointer
duration_s: 5
aspect: 16:9 1920x1080
tech: [gsap]
mood: [friendly, explainer, punchy]
energy: medium
pace: medium
tags: [youtube, annotation, circle, highlight, countdown, callout, pointer, hand-drawn]
---
## Look
On a cyan-to-blue diagonal gradient the words "the thing" sit mid-frame; a red hand-drawn ellipse sweeps around them with a slightly wobbly stroke while a pill chip top right counts 5, 3, 2, 1, 0 sec with a pulse per tick. Afterwards the ellipse and chip fade, leaving only the text.

## How it's built
- GSAP + SVG: stroke-dash draw-on for the ellipse and a countdown chip pulsing each tick.
- Font Inter; colours red #e62e2e, white, cyan/blue gradient.
- Variables are not exposed; retarget by changing ellipse position/size in the source.
- 5 s at 1920x1080.

## Use it for
- Circle a detail on a screen recording ("look at this setting").
- "Quiz" moment with a visible countdown before the reveal.
- Calling attention to a mistake or hidden element in a tutorial.
- Retention beat mid-video asking "can you spot it?"

## Avoid when
- Pro corporate edits where hand-drawn red annotation feels cheap.

## Pairs with
- SFX: Marker scribble on the ellipse draw (~0.3-1.2 s); Tick per countdown number, buzzer or ding at 0.
- Looks: yt-feather-highlight, whiteboard-ink
