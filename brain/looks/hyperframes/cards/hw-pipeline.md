---
slug: hw-pipeline
name: Hand-Drawn Flowchart
category: Blocks / -
kind: block
install: npx hyperframes add hw-pipeline
duration_s: 7.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [handmade, casual, clear, friendly]
energy: low
pace: medium
tags: [flowchart, pipeline, handwritten, process, steps, arrows, caveat, explainer]
---
## Look
Dark charcoal board where hand-drawn white wobbly boxes labelled 'Idea', 'Record', 'Shine!' (Caveat) draw on one by one, linked by yellow curved arrows. The row slides from the left towards the centre as nodes are added, then holds. Lines slightly jitter like marker on paper.

## How it's built
- DOM + SVG + GSAP (power2 draw-on strokes); boxes and connectors generated from a node list.
- 7 s; colours #f4f2ec paper white, #6d6dff violet, #ffb020 amber.
- No exposed variables; edit the node array and labels in the HTML.
- Linear left-to-right layout.

## Use it for
- Simple 3-step process ('Idea -> Record -> Shine') in a creator-tips video
- Roadmap or workflow slide for a casual tutorial or newsletter promo
- Whiteboard-style explainer overlaid on talking head
- Course module overview showing sequence

## Avoid when
- Branching logic or more than ~5 nodes
- Polished corporate decks

## Pairs with
- SFX: marker scribble for each box, light whoosh on each arrow draw, soft tick as each label lands.
- Looks: flowchart, hw-frame, hw-text-cloud.
