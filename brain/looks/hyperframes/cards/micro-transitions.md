---
slug: micro-transitions
name: Micro Transitions
category: Motion & effects / Effects
kind: component
install: npx hyperframes add micro-transitions
duration_s: n/a
aspect: fits host
tech: []
mood: [tactile, clean, ui, modern]
energy: low
pace: fast
tags: [badge, dropdown, modal, tabs, tooltip, success-check, micro-interaction, ui-pack]
---
## Look
A very pale grey canvas showing a small UI vocabulary spread thinly: a black app icon with a red notification badge, white cards ('Ready to publish? / All checks passed', 'Actions / Export, duplicate, archive'), a segmented Draft/Live tab control with a sliding indicator, a dark 'Copied' tooltip and a black check mark. Everything pops, slides and draws in together and then the whole set fades out at the end. Light, airy, tiny elements.

## How it's built
- Plain HTML/CSS + JS driven by a CSS custom property: animate --hf-micro-progress from 0 to 1 (and optionally --hf-micro-tab 0 to 1 for the segmented control). 'transitions.dev-inspired'.
- Variables: badge '3' (chip text), tooltip 'Copied', tone red|amber|violet, travel standard (and others).
- Six patterns: badge pop, dropdown reveal, modal open, tab indicator, tooltip appear, success check draw.
- No tech tag, duration n/a; elements are small, so crop/scale in for video.

## Use it for
- UI micro-interaction showreel or design-system promo
- Cutaway icons in a SaaS explainer (notification, tooltip, success)
- Reusing individual pieces (check draw, badge pop) as overlays
- Teaching UI animation principles

## Avoid when
- As a standalone scene - elements are tiny and scattered
- Large-screen impact

## Pairs with
- SFX: soft pops for badge/tooltip, a small whoosh for dropdown/modal, a satisfying check-draw tick, light click for the tab switch.
- Looks: input-feedback, press-ripple, panel-reveal
