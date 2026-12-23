---
slug: light-sweep-pass
name: Light Sweep Pass
category: Motion Scenes / -
kind: component
install: npx hyperframes add light-sweep-pass
duration_s: 4
aspect: fits host
tech: [gsap]
mood: [polished, premium, soft]
energy: low
pace: slow
tags: [light, sweep, relight, highlight, ui-scene, shadows, gradient, lighting]
---
## Look
A grey UI scene (a hero card and three small cards with violet dots) starts dull; a soft diagonal band of light crosses the frame once, brightening the page to near-white while highlights and drop shadows shift in lockstep. The light then settles to rest.

## How it's built
- GSAP drives one `--light-x` CSS custom property that updates all highlights and shadows together.
- Variables: `angle` (115), `sweep_at` (0.9 s), `strength` (standard), `accent`, `exit`.
- Uses slotted content; drop your own UI in.
- 4 s.

## Use it for
- Make a dull UI mockup feel alive in a product video.
- "Lights on" reveal of a feature or dashboard.
- Premium sweep across a flat-lay or brand sheet.
- Intro polish for a landing-page walkthrough.

## Avoid when
- Dark, noisy backgrounds.

## Pairs with
- SFX: Soft airy sweep, subtle glassy shimmer.
- Looks: gloss-sweep, vignette
