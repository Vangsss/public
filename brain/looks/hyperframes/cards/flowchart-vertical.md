---
slug: flowchart-vertical
name: Flowchart Vertical
category: Blocks / -
kind: block
install: npx hyperframes add flowchart-vertical
duration_s: 12.0
aspect: 9:16 1440x2560
tech: [gsap]
mood: [playful, explanatory, clear, mobile]
energy: medium
pace: medium
tags: [flowchart, decision-tree, vertical, 9:16, stories, sticky-notes, cursor, svg]
---
## Look
The portrait twin of flowchart: white canvas with a yellow root note 'Should I learn to code?' at the top, black elbow connectors dropping to Yes (green) and Not sure (orange), then four coloured sticky leaves. A purple 'You' cursor appears, one note is retyped, a thumbs-up pops on the chosen leaf. Tree sits in the top half of a tall frame.

## How it's built
- Same DOM + SVG + GSAP build as flowchart (back.out(1.7) pops), but 1440x2560 portrait.
- 12 s; no variables, so edit text/colours in the HTML.
- The tree occupies only the upper ~half of the portrait frame, so scale it up or place captions beneath.
- Inter font; thin lines can be hard to read on a phone, so consider thicker strokes.

## Use it for
- TikTok / Reels / Shorts explainer with a branching decision
- 'Which option is for you?' quiz-style vertical video
- Story-style tutorial step shown over a voiceover
- Vertical SaaS ad showing a decision logic

## Avoid when
- Landscape timelines unless reframed
- Dense trees that need larger text

## Pairs with
- SFX: same as flowchart: marker-draw on connectors, pop per note, mouse click, typing ticks, success pop; add a short whoosh on cut-in for vertical feeds.
- Looks: flowchart, hw-text-cloud, mk-progress-stat.
