---
slug: shared-axis-y
name: Shared Axis Y
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add shared-axis-y
duration_s: n/a
aspect: fits host (component; preview shown 16:9)
tech: []
mood: [ui, modern, clean, motion-design, editorial]
energy: medium
pace: medium
tags: [shared-axis, vertical, text-swap, per-word, ui-motion, transition, material, headline, swap]
---
## Look
A white card on light grey with a segmented 'Plan / Debug / Ask' mode switcher above a big black headline ('Plan Debug Ask'); the headline's words swap with a vertical shared-axis motion, each word travelling up from one side of the baseline. The sheet is sampled after the swap, so the text sits in different horizontal places but is otherwise static.

## How it's built
- DOM, CSS-variable driven, per-word vertical translate + fade; no libraries in the tech list.
- Variables: direction (up / down), distance (close / standard / far), tone (ink / paper / accent).
- Palette #18181b / #fafafa / #34d399; the preview adds a UI-card context.
- Intended as a text-swap primitive for UI mockups.

## Use it for
- UI/screen-recording explainers when a tab or mode changes and the label swaps.
- Headline swap when switching between sections in a SaaS demo.
- Editorial word swap in a text-driven video.
- Subtitle line change that should feel synchronised with a UI state.

## Avoid when
- Standalone cinematic titles.
- Long paragraphs.

## Pairs with
- SFX: Light UI click on the switch; Soft swish for the word travel; Gentle tick on settle.
- Looks: shared-axis-z, line-swap
