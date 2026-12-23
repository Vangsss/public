---
slug: vox-annotate
name: Vox Annotate
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add vox-annotate
duration_s: 4
aspect: fits host (component; preview shown 16:9)
tech: [gsap]
mood: [editorial, explainer, dark, journalistic, precise]
energy: medium
pace: medium
tags: [annotate, callout, marker, connector, label, vox, explainer, highlight, keyword]
---
## Look
White Inter sentence on near-black ('Numbers need context to land'); after a beat, a hand-drawn violet oval circles the keyword 'context' and a thin connector line draws up to a tiny mono callout label ('this is the point') at upper right. The three actions fire as one choreographed beat, then everything holds.

## How it's built
- DOM + SVG stroke draws via GSAP, 4 s.
- Variables: text ('Ship the story, not the spec'), keyword ('story'), note ('the annotate beat'), style (highlight / circle / underline / scribble), draw_at (0.9 s), accent (green / blue / violet), exit (none / fade / up).
- Palette #0b0c0e / #f8fafc / accents.
- keyword must match a word in text exactly.

## Use it for
- Vox/Johnny-Harris-style annotate on a stat or claim in an explainer.
- Callout with a side note on a key word in a documentary video.
- Emphasise a term and define it in the label.
- Highlight a number plus a short caveat.

## Avoid when
- Light backgrounds without recolouring.
- Multi-keyword sentences.

## Pairs with
- SFX: Marker scribble as the oval draws; Tiny pen-line zip as the connector draws; Soft pop on the label appearing.
- Looks: marker-highlight, inline-highlight
