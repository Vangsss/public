---
slug: yt-camera-move
name: Camera Punch-In
category: Motion & effects / Camera
kind: component
install: npx hyperframes add yt-camera-move
duration_s: 4.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [vibrant, energetic, creator, dynamic]
energy: high
pace: fast
tags: [camera-punch-in, zoom, tilt-pan, youtube, creator, grid, gradient, defocus]
---
## Look
The self-preview is a saturated cyan-to-blue-to-violet gradient with a faint perspective grid and the word 'FOOTAGE' standing in for a clip. The wrapper punches in, slides and tilts in 3D (the grid lines visibly skew) with cubic easing, and an edge-defocus pulse softens the corners as the move lands. Cyan (#35c8d9), royal blue (#2a7fff) and violet (#7d5cff).

## How it's built
- DOM + GSAP helper functions: ytCameraMove(tl, selector, startTime, {zoom, slideY, ...}), ytDefocusPulse(tl, overlay, time, amount), ytCameraReset(tl, selector, time) - copy the helpers into your host script and wrap a video/include/card.
- Markup: add <div class="yt-cm-defocus"> as a sibling above the moving layer for the edge blur.
- Cubic-ease defaults; 3D tilt-pan uses CSS perspective.
- Font Inter; 4.0s preview, 1920x1080. The gradient/FOOTAGE is only the demo.

## Use it for
- Punch-in on a talking-head or screen clip to emphasise a line (YouTube-style zoom)
- Creator-style camera moves on static B-roll or UI cards
- Impact beat: quick zoom + tilt on a punchline
- Adding motion to a locked-off clip when the voiceover hits a key word

## Avoid when
- Calm, corporate pieces - the moves are energetic
- Clips that already have strong camera movement

## Pairs with
- SFX: quick whoosh or swish on each punch-in, bass thump on the peak of a hard zoom, optional glitch tick or camera shutter click on the reset.
- Looks: camera-shake, push-in, motion-blur
