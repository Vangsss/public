---
slug: code-morph
name: Code Morph
category: Code / Code Animations
kind: block
install: npx hyperframes add code-morph
duration_s: 7.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [techy, smooth, developer, clever]
energy: low
pace: medium
tags: [code, morph, magic-move, transform, refactor, shiki, editor, tutorial]
---
## Look
Dark editor window 'refactor.js - Code Morph'. A dim old-style loop function fades in, then its tokens glide, fade and re-flow into a chained filter/map version, and finally collapse into a one-line arrow function; leaving tokens fade out and new ones fade in.

## How it's built
- DOM + GSAP, re-driving Shiki Magic Move as a paused, seek-safe timeline (power1/power2 eases), with tokens matched across snippets.
- Code is pre-tokenised with Shiki at author time and baked into window.__TOKENS, so changing the snippet means re-baking tokens, not just editing text.
- 7 s; three-stage transformation; no composition variables.
- Keep snippets short so token matching looks intentional.

## Use it for
- Showing a refactor from verbose to concise code
- Before/after in 'clean code' or 'JS tips' videos
- Evolution of an API or syntax across versions
- Short-form Shorts demonstrating a one-line trick

## Avoid when
- When the two snippets share few tokens, as the morph just looks like a cross-fade
- Big code blocks

## Pairs with
- SFX: keyboard clacks while tokens move, soft glide/swish for the morph, gentle chime on the final one-liner.
- Looks: code-diff, code-highlight, code-scroll.
