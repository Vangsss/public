---
slug: mk-usage-arc
name: Hairline Arc Gauge
category: Motion & effects / Effects
kind: component
install: npx hyperframes add mk-usage-arc
duration_s: 4.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [minimal, apple-like, calm, precise]
energy: low
pace: medium
tags: [gauge, arc, usage, percentage, counter, hairline, ring, kpi]
---
## Look
A near-white pale blue slide with one small thin circular arc in the centre in a blue hairline stroke and a large number inside ('16%' climbing to '76%') with a tiny 'Usage' label. The arc draws clockwise while the percentage counts up from the same value, holds at 76%, and then the gauge fades in the last beat. Almost empty frame; thin blue stroke, dark grey text.

## How it's built
- DOM/SVG + GSAP helper: one helper call drives the arc stroke-dashoffset and the count together (r=92 in a 220px box; the helper reads the circle's radius so resizing the box + r just works).
- No registered variables; edit the percentage/label in the markup (copy the .mk-arc CSS and the helpers).
- 4.0s 1920x1080; the gauge is small in frame - scale it for emphasis.
- Matches the mk-line-graph visual family (Apple-like hairlines, #0071e3).

## Use it for
- Usage/quota/progress callout in a product or Apple-style keynote video
- Battery/storage/score hero number
- KPI beat with a clean number reveal
- Minimal infographic insert

## Avoid when
- Energetic or colourful edits
- When the gauge must be large - rescale it

## Pairs with
- SFX: soft rising tonal sweep for the draw, tick pulses synced to the count, gentle chime on landing.
- Looks: conic-progress-ring, mk-line-graph, star-rating-fill
