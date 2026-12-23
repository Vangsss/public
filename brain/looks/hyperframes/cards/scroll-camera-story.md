---
slug: scroll-camera-story
name: Scroll Camera Story
category: Motion & effects / Camera
kind: component
install: npx hyperframes add scroll-camera-story
duration_s: 5.5
aspect: fits host
tech: [gsap]
mood: [airy, light, editorial, product]
energy: medium
pace: medium
tags: [scroll, parallax, camera, sections, landing-page, forced-scroll, depth-layers, story]
---
## Look
A pale lavender-white world with soft purple and grey blurred blobs and tiny drifting specks. A tall stack of numbered skeleton sections (01 hero lines, 02 three-column cards with one purple highlighted, 03 bullet list, 04 CTA with a blue button) travels past the camera top to bottom; foreground layers move faster than background, each section rises softly as the camera reaches it, and the pass decelerates into the held last section. Light grey-blue skeletons, indigo accent.

## How it's built
- DOM + GSAP camera-servo: all camera state is one object (cam.t progress 0-1, plus a drift object) and a single applyCamera() writer sets every layer transform, so any seek reproduces the same frame.
- Variables: sections 3, travel 220, cues '', accent green, exit none.
- Four depth layers (far slowest, foreground fastest); micro-drift uses integer sine cycles ending at exactly zero for a dead-still hold.
- 5.5s default; sections are slots to fill with real content.

## Use it for
- Fake website/landing-page scroll-through in a SaaS promo
- Story of steps 01-04 in an explainer (problem, features, plan, CTA)
- Presenting a long deck/page as a cinematic pass
- Product onboarding flow overview

## Avoid when
- Dark, gritty styles - it is airy and light by default
- Screen recordings of a real scroll

## Pairs with
- SFX: soft continuous air/scroll whoosh with slight pitch rise, gentle ticks as sections settle, a subtle button click on the final CTA.
- Looks: pan-stations, ui-focus-zoom, device-frame-stage
