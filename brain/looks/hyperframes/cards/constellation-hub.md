---
slug: constellation-hub
name: Constellation Hub
category: Motion Scenes / -
kind: component
install: npx hyperframes add constellation-hub
duration_s: 4.5
aspect: fits host
tech: [gsap]
mood: [techy, systematic, clear]
energy: medium
pace: medium
tags: [diagram, hub-and-spoke, connectors, nodes, ecosystem, features, svg, lines]
---
## Look
A purple-outlined hub box "Creator OS" sits centre on near-black; five labelled nodes (Capture, Compose, Animate, Render, Publish) brighten in narration order as lavender lines draw outward, then everything locks into one clean lockup with a subtle edge float.

## How it's built
- SVG connector paths drawn with real measured length plus staggered node reveal in GSAP.
- Variables: `hub_label`, `nodes` (comma list), `cues` (optional timestamps), `accent`, `exit`.
- Use `cues` to align nodes with voice-over timing.
- 4.5 s.

## Use it for
- "How it all connects" diagram in a product explainer.
- Feature overview synchronised to narration.
- Ecosystem or integrations slide for a pitch video.
- Workflow overview in a YouTube pipeline tutorial.

## Avoid when
- More than ~6 nodes.

## Pairs with
- SFX: Soft pings per node as it lights up, thin zip as each line draws.
- Looks: radial-surround, locked-nucleus-orbit
