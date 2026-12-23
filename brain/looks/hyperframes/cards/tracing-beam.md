---
slug: tracing-beam
name: Tracing Beam
category: Product Demo / -
kind: component
install: npx hyperframes add tracing-beam
duration_s: 4.5
aspect: fits host
tech: [gsap]
mood: [techy, premium, smooth, minimal]
energy: medium
pace: medium
tags: [beam, svg-path, workflow, steps, glow, nodes, product-demo, cyan]
---
## Look
Three dim nodes (01 Capture, 02 Compose, 03 Render) sit scattered inside a dark slate panel on a near-black frame. A thin glowing violet-white comet streaks along one invisible path, and as it passes each node that node lifts, brightens to white text, and gets a soft halo before dimming again. Dark navy-slate with a single luminous accent line; calm, precise motion.

## How it's built
- DOM + GSAP with a single SVG path; the beam is a dash whose offset is animated, and each node is triggered in sequence by path progress.
- Variables: labels ('Search,Preview,Export'), accent (cyan default, appears violet in preview).
- Default 4.5 s; no fonts or assets beyond system sans and mono.
- Component takes its size from the host; node positions are authored in the file.

## Use it for
- Illustrating a 3-step process (capture, compose, render) in a SaaS or dev-tool explainer.
- Data-flow or pipeline overview before diving into each step.
- Highlighting a user journey over a stylised UI backdrop.
- Intro to a feature list so each point is introduced with a beam hit.

## Avoid when
- You need exact, readable UI; node chips are small and dim until hit.
- Very short cuts under 3 s.

## Pairs with
- SFX: soft sci-fi whoosh as the beam launches, a tiny glassy ping as each node lights up, faint shimmer tail between nodes.
- Looks: state-chip-rail, offset-path-traveler, screen-flow-carousel
