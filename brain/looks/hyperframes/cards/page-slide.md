---
slug: page-slide
name: Page Slide
category: Motion & effects / Motion Primitives
kind: component
install: npx hyperframes add page-slide
duration_s: n/a
aspect: fits host
tech: []
mood: [smooth, product, clean]
energy: medium
pace: medium
tags: [page-transition, slide, panel, dashboard, route-change, ui, screen-swap, green]
---
## Look
A slate "Dashboard" card on a pale page is pushed out sideways by a teal-to-green gradient "Analytics" panel sliding in, with a hard edge visible mid-move. Rounded corners, drop shadow, white label pills.

## How it's built
- CSS/DOM primitive with outgoing and incoming panels sliding together.
- Variables: `label_a` (Dashboard), `label_b` (Analytics), `accent` (green), `corner` (round).
- Panels are placeholders for real screen captures.
- No fixed duration.

## Use it for
- Page change in a SaaS tour (Dashboard to Analytics).
- Mobile-app screen swipe in a demo.
- Section handoff between two UI states.
- Carousel step in an explainer.

## Avoid when
- Cinematic cuts between live-action scenes.

## Pairs with
- SFX: Soft slide swish with light thud at the stop.
- Looks: tabs-slide-indicator, card-resize
