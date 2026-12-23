---
slug: exploded-stack
name: Exploded Stack
category: 3D / 3D objects
kind: block
install: npx hyperframes add exploded-stack
duration_s: 5.0
aspect: 16:9 1920x1080
tech: [canvas, gsap, three, webgl]
mood: [clean, technical, bright, explanatory]
energy: low
pace: medium
tags: [diagram, isometric, architecture, layers, labels, explainer, light, system]
---
## Look
Pale grey page with a bold black title 'How a request moves' at top left and an isometric white stack of four plates. The plates float apart one at a time, each getting a thin leader line and numbered label (01 Interface, 02 API gateway, 03 Services, 04 Data) with a blue accent on the active layer, hold exploded, then collapse back into a single stack.

## How it's built
- Canvas/three.js isometric plates animated with GSAP; labels and leader lines as DOM/SVG overlays.
- Variables: title='How a request moves', layer_1..layer_4 labels (Interface, API gateway, Services, Data), accent=#0a84ff, background=#f4f4f5.
- Font ES Inter; 5 s total so labels appear fast, roughly one per second.
- Four layers by design; more needs editing the source.

## Use it for
- Architecture or tech-stack explainer step in a developer YouTube video
- Explaining OSI-style layers, a funnel, or a product's anatomy
- SaaS onboarding video showing how a request or data flows
- Course slide animation under voiceover that walks through each layer

## Avoid when
- Dense systems with more than four to five layers
- Dark-theme videos unless you change background/accent

## Pairs with
- SFX: light paper slide or tick on each plate lift (~0.6-3 s), soft UI pop on each label, whoosh-down on the collapse at the end.
- Looks: pairs with flowchart and hw-pipeline for follow-up diagrams.
