---
slug: camera-shake
name: Camera Shake
category: Motion & effects / Camera
kind: component
install: npx hyperframes add camera-shake
duration_s: 6.0
aspect: 16:9 1920x1080
tech: [gsap, video]
mood: [energetic, gritty, cinematic, realistic]
energy: high
pace: fast
tags: [camera-shake, handheld, telephoto, rig, impact, shake, wrapper, helper]
---
## Look
A preview world with a dark blue night-city scene (lit building grids) overlaid with a viewfinder grid, white corner brackets and a red crosshair, and the bold white words 'CAMERA SHAKE'. The whole frame jitters with small handheld-style translations and tiny rotation; a status line along the bottom reads 'handheld-normal-mild | 50mm | x1 amp x1 freq | rot on | overscan 1.238'. Palette: navy, steel blue, white text, red accents.

## How it's built
- DOM + GSAP helper function cameraShake(tl, selector, {profile, duration}) - copy the CSS (.camera-shake-frame / .camera-shake-rig) and the helper into a host composition, wrap the shot (e.g. a <video>) in the rig.
- Nine measured profiles (handheld, telephoto, rig; mild/normal/strong; wide-angle) with per-lens projection; closed-form and seek-safe.
- Variables: shakeProfile 'handheld-normal-mild', shakeIntensity 1, shakeFrequency 1, shakeRotation true.
- The rig overscans (about 1.24x here) to hide edges - plan for crop.

## Use it for
- Adding handheld energy to a static motion-graphic or screen capture
- Impact/explosion emphasis on a drop moment
- Shot-matching static assets into found-footage or documentary edits
- Hype intros where titles shake with the beat

## Avoid when
- Text that must stay perfectly readable at strong settings
- Calm, premium brand pieces

## Pairs with
- SFX: low rumble or impact boom aligned to peak shakes, rattle/foley of rig movement, sub-bass hit on big jolts.
- Looks: yt-camera-move, motion-blur, shutter-slam
