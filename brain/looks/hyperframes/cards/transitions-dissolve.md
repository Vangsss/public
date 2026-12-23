---
slug: transitions-dissolve
name: Dissolve Transitions
category: Transitions / CSS Transitions
kind: block
install: npx hyperframes add transitions-dissolve
duration_s: 24
aspect: 16:9 1920x1080 (showcase of several transitions between two demo scenes)
tech: [gsap]
mood: [demo, soft, classic, smooth, clean]
energy: low
pace: slow
tags: [transitions, dissolve, crossfade, blur-crossfade, focus-pull, color-dip, fade, showcase, catalog]
---
## Look
A 24 s showcase of four dissolves named in the bottom caption bar: Crossfade, Blur Crossfade, Focus Pull and Color Dip (to black), between navy SCENE A and coral SCENE B with a title slate and end slate. The contact sheet catches coral scenes and the caption names.

## How it's built
- DOM + GSAP with opacity, blur and brightness tweens on the scene layers, 24 s block.
- Palette #e07a5f / #0d1b2a / #1b263b / #778da9; scenes are placeholders.
- Prompt phrases: 'use a crossfade transition', 'use a color dip to black transition'.
- Cheap to render, no WebGL.

## Use it for
- Everyday cross-dissolve between interview and B-roll.
- Dip to black at chapter ends or before the outro.
- Focus-pull change between a product and its context.
- Neutral fall-back transition for any edit.

## Avoid when
- When the cut should be sharp or rhythmic.
- Overuse; dissolves every cut feels slow.

## Pairs with
- SFX: Soft airy swell or subtle whoosh; Room-tone crossfade between scenes; Low pad for a dip to black.
- Looks: transitions-blur, flash-through-white
