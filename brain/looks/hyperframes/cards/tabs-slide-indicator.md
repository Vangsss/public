---
slug: tabs-slide-indicator
name: Tabs Slide Indicator
category: Motion & effects / Effects
kind: component
install: npx hyperframes add tabs-slide-indicator
duration_s: n/a
aspect: fits host
tech: []
mood: [clean, minimal, app-like]
energy: low
pace: fast
tags: [tabs, segmented-control, toggle, ui, pill, indicator, light-ui, primitive]
---
## Look
A light grey frame with a rounded segmented control labelled Plan, Debug, Ask. A solid black pill with white text slides from Plan to Debug with a soft drop shadow and settles. Monochrome, flat, very quick.

## How it's built
- CSS/DOM primitive animated with an eased position and width tween of the indicator element.
- Variables: `accent` (ink), `width` (standard), `shape` (pill), `labels` ("Plan,Debug,Ask").
- No fonts or assets declared; labels are comma-separated text.
- No fixed duration in the index; time it in the host composition.

## Use it for
- Showing a mode switch ("Free / Pro", "Before / After") in a software tutorial.
- Menu-selection beat in a UI walkthrough or product demo.
- Explaining three options and highlighting which one the viewer should pick.
- Small UI accent inside a larger app mockup scene.

## Avoid when
- When you need a big, dramatic transition; it is a small detail.

## Pairs with
- SFX: Short UI click when the pill starts, soft tick on landing; Quiet slide swish.
- Looks: icon-swap, page-slide
