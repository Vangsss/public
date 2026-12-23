---
slug: screen-flow-carousel
name: Screen Flow Carousel
category: Product Demo / -
kind: component
install: npx hyperframes add screen-flow-carousel
duration_s: 5.0
aspect: fits host
tech: [gsap, video]
mood: [premium, techy, smooth, minimal]
energy: medium
pace: medium
tags: [carousel, app-screens, product-demo, slots, captions, rail, walkthrough, screenshots]
---
## Look
Two to five app screens sit on a horizontal rail: the centered one is bright and large with a thin blue outline, neighbours recede smaller and dimmer. On each cue the rail throws sideways with a velocity-matched start and a long, soft catch while a small mono caption under the rail (Capture, Compose, Render, Publish) swaps. Default skeleton screens are grey blocks and bars on near-black; blue accent highlights the active one.

## How it's built
- DOM + GSAP; CSS variables --sfc-w, --sfc-gap and --sfc-pos position the rail.
- Screens are slots: <template data-slot='screen-flow-carousel-screen-N'> in the host doc can hold an <img>, muted <video> or HTML; otherwise token skeletons (list, grid, chart, article) render.
- Variables: screens (3), captions, cues (comma list of advance times in s), accent (green), exit (none).
- Default 5 s; throw/catch easing is custom, cues landing early still look smooth.
- Gotcha: the template slots must live at document level, not inside the clip.

## Use it for
- Walking through a workflow: capture, compose, render, publish with real screenshots.
- App feature tour in a SaaS promo; each cue lines up with a voiceover phrase.
- Showing 3 screens of a Figma/website design before a CTA.
- Screen-recording highlights where you only have stills.

## Avoid when
- You need one screen to fill the frame for legibility; neighbours waste space.
- Fast-paced social edits; the long-tail catch feels slow.

## Pairs with
- SFX: soft swish/whoosh on each throw, tiny settle thud or UI click on catch, subtle tick on caption swap.
- Looks: sticky-mock-swap, state-chip-rail, app-showcase
