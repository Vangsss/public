---
slug: code-scroll
name: Code Scroll To Line
category: Code / Code Animations
kind: block
install: npx hyperframes add code-scroll
duration_s: 6.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [techy, clean, developer, instructive]
energy: low
pace: medium
tags: [code, scroll, long-file, spotlight, line-numbers, module, walkthrough, gsap]
---
## Look
Dark editor window 'fetchWithRetry.js - Code Scroll To Line' with a long file at 20+ lines. The view starts at line 1 (imports), the camera scrolls the file up to bring line 12 to centre, and a pale-blue band spotlights that line while the rest dims.

## How it's built
- DOM + GSAP (power1/power2 eases); the whole code column is translated so the target line lands in the middle, then a highlight band and dimming are applied.
- Code is pre-tokenised with Shiki at author time and baked into window.__TOKENS, so changing the snippet means re-baking tokens, not just editing text.
- 6 s; scroll(tl, surface, state, start, targetLine) is parameterised by the target line in the HTML; no composition variables.
- Window shows about 20 lines at once; long lines are clipped.

## Use it for
- Walking through a real module to a specific line in a code-review video
- 'Here is the bug' moment in a debugging video
- Docs or architecture tour of a long file
- Bridge from a full-file view to a highlighted detail

## Avoid when
- Short snippets that fit in view (use code-highlight)
- Narration that needs many different targets

## Pairs with
- SFX: soft scrolling swish or mouse-wheel ticks, subtle focus ping when the line lights up.
- Looks: code-highlight, code-diff, code-morph.
