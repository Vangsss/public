---
slug: keyframe-scrub-stack
name: Keyframe Scrub Stack
category: Motion & effects / Effects
kind: component
install: npx hyperframes add keyframe-scrub-stack
duration_s: n/a
aspect: fits host
tech: []
mood: [clean, technical, neutral, informative]
energy: low
pace: medium
tags: [keyframes, stack, cards, easing, timeline, offset, stagger, presets]
---
## Look
A white rounded card on light grey fills in with a stack of three grey-white inner cards labelled 'Keyframe 1 / t = 0.00s - linear', 'Keyframe 2', 'Keyframe 3' that fan out with a slight offset and show a row of five dark dots at the bottom. After the initial reveal it mostly holds with small position shifts. Pure monochrome, UI-like.

## How it's built
- Plain HTML/CSS component driven from a paused GSAP timeline; advanced primitive - MotionPath examples need GSAP MotionPathPlugin, a Three.js example exposes a render(progress) adapter.
- No tech tags or variables; cards are static HTML with easing preset labels.
- Seekable: never use a free-running requestAnimationFrame loop.
- Duration n/a; ~3s in preview.

## Use it for
- Explaining keyframes/easing in an animation tutorial
- Stacked-card transition between feature states
- Design-system reel showing offset timing
- Template for building a bespoke card stack

## Avoid when
- Anything needing real visual interest - the default is plain
- Quick social cuts

## Pairs with
- SFX: soft card shuffle sounds (paper-flicks), subtle ticks per keyframe landing, quiet UI whoosh.
- Looks: camera-rig-depth-stack, beat-timeline, panel-reveal
