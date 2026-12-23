---
slug: transitions-3d
name: 3D Transitions
category: Transitions / CSS Transitions
kind: block
install: npx hyperframes add transitions-3d
duration_s: 11
aspect: 16:9 1920x1080 (showcase of several transitions between two demo scenes)
tech: [gsap]
mood: [demo, techy, dimensional, slick, presentation]
energy: medium
pace: medium
tags: [transitions, 3d, card-flip, perspective, showcase, css, scene-change, rotate, catalog]
---
## Look
A showcase on navy and coral demo scenes: a title card ('3D TRANSITIONS, 1 Transition'), then SCENE A (ONE, navy) flips into SCENE B (TWO, coral) with a '3D Card Flip' caption in a black bottom bar, then an end slate. The contact sheet catches the scenes fading in and out around the flip, so the 3D rotation itself is not visible.

## How it's built
- DOM + GSAP with CSS 3D perspective transforms, 11 s showcase block with a title slate, the transition demo and an end slate.
- Palette #778da9 / #0d1b2a / #1b263b / #e07a5f; the A and B scenes are placeholder cards you replace.
- Use it to copy the transition recipe (perspective, rotateY, backface visibility) into your own scene change.
- Bottom caption bar shows the transition's name.

## Use it for
- Card-flip scene change between two sections in an explainer or presentation video.
- Before/after reveal where one card flips to the other side.
- UI-style flip between product screens.
- Reference for building your own 3D rotate transitions.

## Avoid when
- Fast-cut montages; the flip needs about a second.
- Cinematic footage, which reads as slideshow.

## Pairs with
- SFX: Whoosh with a paper-flip or card flick; Soft thud on landing; Subtle airy tail.
- Looks: transitions-scale, transitions-push
