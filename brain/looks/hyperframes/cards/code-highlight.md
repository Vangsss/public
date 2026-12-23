---
slug: code-highlight
name: Code Highlight Sweep
category: Code / Code Animations
kind: block
install: npx hyperframes add code-highlight
duration_s: 5.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [techy, clean, focused, developer]
energy: low
pace: medium
tags: [code, highlight, focus, spotlight, editor, line-numbers, tutorial, gsap]
---
## Look
Dark editor window 'loadConfig.js - Code Highlight Sweep' on near-black with blue/green glows. Five numbered lines of syntax-highlighted code appear, then a pale-blue highlight band sweeps onto line 2 while the other lines dim, holding the eye on that one line.

## How it's built
- DOM + GSAP (power2.inOut sweep); lines are DOM rows with a highlight bar animated between targets and the rest dimmed via opacity.
- Code is pre-tokenised with Shiki at author time and baked into window.__TOKENS, so changing the snippet means re-baking tokens, not just editing text.
- 5 s; target line is set in the HTML (no exposed variables).
- JetBrains Mono at ~27 px; line numbers shown.

## Use it for
- Pointing at one line in a code explanation ('this line does the work')
- Quick focus beat after code-diff or code-morph
- Voiceover-synced emphasis in a dev tutorial
- Social snippet showing the one important line

## Avoid when
- Longer than ~10 lines of code
- When you need several highlights; edit to chain sweeps

## Pairs with
- SFX: soft whoosh/sweep for the band, subtle highlight 'ping', short keyboard tick when lines appear.
- Looks: code-scroll, code-diff, code-morph.
