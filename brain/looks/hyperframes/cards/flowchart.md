---
slug: flowchart
name: Flowchart
category: Blocks / -
kind: block
install: npx hyperframes add flowchart
duration_s: 12.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [playful, explanatory, clear, collaborative]
energy: medium
pace: medium
tags: [flowchart, decision-tree, diagram, sticky-notes, cursor, svg, explainer, whiteboard]
---
## Look
White whiteboard-style canvas with a decision tree: a yellow root note 'Should I learn to code?' branches with black elbow connectors into Yes / Not sure (green, orange), then four coloured sticky-note leaves (purple, blue, pink, yellow). A purple multiplayer-style cursor labelled 'You' appears, one leaf's text is retyped (red spell-check underline), and a thumbs-up pops on the picked answer.

## How it's built
- DOM + SVG + GSAP (back.out(1.7) pops, power2 draws); connectors draw on as SVG paths, sticky notes pop in staggered.
- Cursor interaction and typing-correction are scripted tweens; labels Inter.
- 12 s at 1920x1080; no variables exposed, so edit the node text and colours in the HTML.
- Tree layout is fixed to 1+2+4 nodes.

## Use it for
- Decision-tree explainer in a how-to or career-advice video
- 'Should you X?' branching explainer for tutorial channels
- Showing a workflow or triage logic in a SaaS or training video
- Course material with a collaborative-whiteboard feel

## Avoid when
- Large, deep trees; the layout is fixed small
- Vertical social videos (use flowchart-vertical)

## Pairs with
- SFX: pencil or marker-draw scratch on connector lines, soft pop/blip as each sticky note appears (~1-3 s), mouse click, typing ticks on the retype, success pop on the thumbs-up.
- Looks: flowchart-vertical (9:16 sibling), hw-pipeline, exploded-stack.
