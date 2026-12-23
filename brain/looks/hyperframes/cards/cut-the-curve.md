---
slug: cut-the-curve
name: Cut the Curve
category: Motion & effects / Effects
kind: component
install: npx hyperframes add cut-the-curve
duration_s: 1.0
aspect: fits host
tech: [gsap]
mood: [fast, punchy, modern, snappy]
energy: high
pace: fast
tags: [hard-cut, whip, transition, velocity-match, swipe, power4, motion-blur, bridge]
---
## Look
A dark navy stage with a soft glow at left and a dark info card (small label bar, bright title bar, subtitle bar) sitting centre. The card accelerates sharply off to the right with a blur, the timeline swaps at peak velocity, and an identical-looking card whips in from the far side and decelerates to rest slightly offset. Just one second long; monochrome navy and slate with white bars.

## How it's built
- DOM + GSAP; outgoing uses power4.in along a straight vector, incoming starts on the far side of the same vector and eases with power4.out, with matched blur/opacity at the seam.
- Variables: subject cursor|card|scene, direction left|right|up|down, cutFraction 0.33 (about a 1:2 distance/duration split), blurPx 12, exit none.
- Duration 1.0s - effectively a transition, not a scene.
- Identity does not persist across the cut; it hides a swap behind momentum.

## Use it for
- Bridging two UI states or cards with momentum in a product demo
- Whip transition between sections in a fast explainer
- Matching a swipe on the beat of music
- Short-form transitions in vertical edits

## Avoid when
- Slow, elegant pieces - this is a hard snappy cut
- When the viewer should track one element across the cut

## Pairs with
- SFX: sharp whoosh/whip with the acceleration, a hit or snap right at the swap, tail-off air for the deceleration.
- Looks: match-cut, rubber-band-bumper, directional-wipe
