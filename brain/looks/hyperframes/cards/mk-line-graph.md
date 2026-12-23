---
slug: mk-line-graph
name: Minimal Line Graph
category: Data & charts / Data
kind: block
install: npx hyperframes add mk-line-graph
duration_s: 7.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [minimal, apple-like, clean, premium]
energy: low
pace: medium
tags: [line-graph, two-series, chart, minimal, data-viz, draw-on, legend, growth]
---
## Look
A white-background slide with two smooth lines (blue and mint) over Jan-Jun, drawn on left to right with hollow dots popping at each point and bold value labels (12, 26, 22, 38, 44, 58 and 8, 14, 18, 16, 28, 36) riding the draw front. A dim baseline axis and x-labels fade in first, a small colour-dot legend (Renders, Projects) appears at the end and the graph fades up out. Light, airy, Apple-keynote feel.

## How it's built
- DOM + SVG with GSAP: strokeDashoffset draw (power2.inOut), dots back.out(1.2), labels up-fade; legend at ~2.3s.
- 7.0s, 1920x1080; no registered variables - edit the SVG data and series colours (#0071e3, #45d6c8).
- Whole chart fades/rises out in the last 0.5s, so it is meant to be cut away.
- The contact sheet is cropped oddly (graph appears small); in the video it fills the frame.

## Use it for
- Growth chart in a SaaS or creator revenue update
- Premium product keynote-style data beat
- Two-metric comparison (renders vs projects, views vs subs)
- Investor/summary slide in a pitch video

## Avoid when
- Needs dark or flashy treatment
- More than two series

## Pairs with
- SFX: light sweeping whoosh along the draw, soft pop on each dot, subtle chime at the last point, quiet bed.
- Looks: chart-story, mk-usage-arc, data-chart
