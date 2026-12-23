---
slug: inline-highlight
name: Inline Highlight
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add inline-highlight
duration_s: n/a
aspect: fits host (component; preview shown 16:9)
tech: []
mood: [clean, editorial, friendly, readable, explainer]
energy: low
pace: medium
tags: [highlight, marker, emphasis, underline, text, keyword, css-variable, explainer, callout]
---
## Look
Bold black multi-line text on off-white; a yellow marker band (#fff06a) wipes in behind the phrase 'animated emphasis', starting as a tiny mark and growing across the words. After it completes, the highlight stays put behind the text.

## How it's built
- CSS scale variable animates a highlight pseudo-element behind selected words (scaleX from origin).
- Variables: tint (yellow default / green / blue / violet), thickness (thin / standard / thick), origin (left / right / center).
- Green, blue and violet ride the --brand, --accent, --accent-2 CSS variables; yellow is #fff06a.
- Wrap the target words in the highlight element in the HTML; duration comes from the host.

## Use it for
- Emphasise the key claim in a lecture or explainer slide.
- Highlight a keyword in a quote card on Instagram or LinkedIn video.
- Text-heavy tutorial steps where the important word needs a visual beat.
- Pairs with spoken emphasis: start the wipe on the stressed word.

## Avoid when
- Dark backgrounds without changing ink colour.
- Anything where a hand-drawn feel is wanted; use marker-highlight.

## Pairs with
- SFX: Marker swipe/squeak as the band grows; Soft tick on completion; Whoosh-lite for a faster wipe.
- Looks: marker-highlight, per-word-crossfade
