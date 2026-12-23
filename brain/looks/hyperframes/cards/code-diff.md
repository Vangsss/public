---
slug: code-diff
name: Code Diff
category: Code / Code Animations
kind: block
install: npx hyperframes add code-diff
duration_s: 6.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [techy, clean, developer, explanatory]
energy: low
pace: medium
tags: [code, diff, git, editor, added-removed, tutorial, refactor, gsap]
---
## Look
Dark editor window titled 'greet.js - Code Diff' (red/yellow/green dots) floating on a near-black background with soft blue and green glow blobs. Removed lines show on a red tint then collapse; new lines expand in on a green tint with a green '+' gutter, ending on the three-line added block.

## How it's built
- DOM + GSAP with JetBrains Mono; removed rows collapse in red and added rows expand in green via height/opacity tweens (power2 eases).
- Code is pre-tokenised with Shiki at author time and baked into window.__TOKENS, so changing the snippet means re-baking tokens, not just editing text.
- 6 s; no variables, edit the before/after code in the HTML.
- Window chrome and glow background are included; set them to match your channel brand.

## Use it for
- Explaining a code change in a pull-request or code-review video
- Showing a before/after refactor in a tutorial
- Changelog / release-notes video highlighting an edit
- Teaching what changed between two versions of a function

## Avoid when
- Large diffs across many files
- Non-code topics

## Pairs with
- SFX: soft keyboard clacks or delete 'thunk' as red lines collapse, brighter UI pop/chime as green lines appear, subtle swipe whoosh.
- Looks: code-highlight, code-morph, code-scroll.
