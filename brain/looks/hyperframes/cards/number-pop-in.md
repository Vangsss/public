---
slug: number-pop-in
name: Number Pop In
category: Motion & effects / Motion Primitives
kind: component
install: npx hyperframes add number-pop-in
duration_s: n/a
aspect: fits host
tech: []
mood: [clean, minimal, confident]
energy: medium
pace: fast
tags: [number, stat, metric, pop-in, digits, blur, lift, kpi]
---
## Look
A centred "5.7" in heavy black type with a small grey "k" appears on an off-white page, digits rising from a slight blur in a staggered order, then holding. Plain and typographic.

## How it's built
- DOM/CSS: per-character stagger with blur, lift and opacity.
- Variables: `value` ("5.7"), `unit` ("k"), `lift` (standard), `tone` (ink).
- No assets; default sans.
- No fixed duration.

## Use it for
- Single stat callout ("5.7k subscribers") in a YouTube milestone video.
- Metric reveal inside a data story.
- Price or count reveal in a social ad.
- Intro number for a "top N" list.

## Avoid when
- Counting-up animation; use count-up or number-wheel.

## Pairs with
- SFX: Soft thud per digit landing, small riser leading in.
- Looks: count-up, number-wheel
