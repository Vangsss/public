---
slug: code-snippet-dark-2026
name: Code Snippet - Dark 2026
category: Code / Code Snippets
kind: block
install: npx hyperframes add code-snippet-dark-2026
duration_s: 11.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [techy, editor, polished, modern]
energy: medium
pace: medium
tags: [vscode, editor, code, dark-theme, python, typing, ide, 3d-tilt]
---
## Look
A full VS Code window (activity bar, explorer sidebar, tabs, status bar, line numbers 1-17) floats over a grey-white abstract metallic backdrop with a 'Dark 2026' headline top-left. Python code (a functional toolkit: pluck_deep, compose, unfold) types in per-character with the current line highlighted; a terminal panel opens at the bottom and the whole window finally tilts in 3D perspective. Charcoal (#181818) editor with muted teal/pink/yellow syntax.

## How it's built
- DOM + GSAP, 11.0s 1920x1080, per-character typing from timeline time, no registered variables.
- Editor chrome is large (full workbench) - SVG icons, sidebar tree and status bar are all hand-built HTML.
- Header text ('Official VS Code built-in theme', theme label, source note) is editable in the HTML; backdrop is a light photo-like gradient that clashes with the dark window by design.
- Ends with a perspective tilt of the workbench - good for a transition out.
- Gotcha: tiny text; zoom in with a camera component for legibility.

## Use it for
- Showcasing a VS Code theme or editor setup video
- Intro to a coding tutorial that needs a realistic IDE
- 'Look at this snippet' explainer beat in a dev YouTube channel
- Product demo for a code-related SaaS where the IDE is context

## Avoid when
- Non-technical audiences - the IDE chrome is visual noise
- Short-form vertical without cropping in

## Pairs with
- SFX: keyboard typing loop (laptop-style), soft UI click when the terminal opens, gentle whoosh on the 3D tilt at the end.
- Looks: code-snippet-dark-modern, ui-focus-zoom, push-in
