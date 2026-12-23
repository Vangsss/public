---
slug: motion-blur
name: Motion Blur
category: Motion & effects / Effects
kind: component
install: npx hyperframes add motion-blur
duration_s: 6.0
aspect: fits host
tech: []
mood: [technical, cinematic, dark, precise]
energy: medium
pace: fast
tags: [motion-blur, shutter, after-effects, supersampling, speed-ramp, trail, blur, render-pass]
---
## Look
A pure black stage with a short chart-like list of capsule bars on the right labelled in bold monospace (DRIFT, GLIDE, RUSH, BLAST, WARP) next to a vertical scale (3.0, 1.5, 0.7, 0.35, 0.2). Each capsule flies in from the left or top at a different speed and is rendered with obvious horizontal/vertical smear that is longer for faster ones, then locks into the stack, ending static. White capsules on black.

## How it's built
- Snippet that gives real shutter blur: put data-hf-motion-blur on any element your GSAP timeline animates, nothing else to call.
- How it works: after each timeline update it seeks the timeline to samplesPerFrame sub-frame times across the shutter window, reads each target's resolved transform, restores the time, and averages equal-weight additive copies along the element's real trajectory (translation, scale, rotation, 3D rotation).
- Options: shutter angle, phase, samples per frame. Events are suppressed during sub-seeks so callbacks do not fire.
- Heavier to render with more samples; no variables registered; duration n/a (~4s in preview).

## Use it for
- Adding believable blur to fast text/UI/graphics moves
- Speed-ramp style kinetic type
- Bringing After Effects-like shutter to HyperFrames compositions
- Hype intros and whip-pans

## Avoid when
- Static slides
- Low-power renders - sub-frame sampling costs time

## Pairs with
- SFX: whooshes scaled to speed (longer sweep for the faster capsules), sharp hit when each capsule locks, riser building across the five speeds.
- Looks: echo-smear, shutter-slam, camera-shake
