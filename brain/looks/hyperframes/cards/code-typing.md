---
slug: code-typing
name: Code Typing
category: Code / Code Animations
kind: block
install: npx hyperframes add code-typing
duration_s: 5.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [techy, focused, clean, developer]
energy: low
pace: medium
tags: [code, typing, terminal, developer, tutorial, syntax-highlight, editor, gsap]
---
## Look
A small dark editor window (traffic-light dots, filename 'loadConfig.js - Code Typing') floats on a near-black navy field with faint blue and green radial glows. Syntax-coloured JavaScript (pink keywords, purple function names, blue/orange literals) types in token by token with a thin caret tracking the frontier and line numbers 1-5 already present. It starts on an empty window and ends on a fully typed five-line function; nothing moves except the text.

## How it's built
- DOM + GSAP, paused timeline; 'deterministic, no CSS animation' - every character reveal is driven by timeline time, so it seeks cleanly.
- Font is JetBrains Mono (needs to be available at render); fixed 1920x1080 stage, 5.0s.
- Background is a radial gradient plus a 64px faint grid; window is centered but only about 70% of frame width, so text is small on a phone crop.
- Code content lives in the HTML token spans; no declared variables in the registry, so you edit the source to change the snippet.
- Gotcha: the window leaves a lot of empty dark space - scale the #root or crop in on the code for readability.

## Use it for
- Cold-open of a coding tutorial where a function appears being written
- Insert shot in a tech explainer when you say 'the config loader looks like this'
- Dev-tool promo hero: code typing behind a voiceover
- Lower-third style b-roll for a programming Short (crop/zoom to the window)
- Background texture under a title in a developer podcast clip

## Avoid when
- The code must be readable for more than 5s - it is short and the text is small
- Vertical formats without scaling, text gets tiny

## Pairs with
- SFX: keyboard clack loop under the typing (soft mechanical, low volume), a subtle UI tick when the last line completes, optional soft synth pad bed.
- Looks: terminal-simulator, code-snippet-dark-modern, push-in
