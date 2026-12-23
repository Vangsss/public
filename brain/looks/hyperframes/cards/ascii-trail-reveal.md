---
slug: ascii-trail-reveal
name: ASCII Trail Reveal
category: Data & charts / Data
kind: component
install: npx hyperframes add ascii-trail-reveal
duration_s: 4.0
aspect: fits host
tech: [gsap]
mood: [techy, cinematic, dark, mysterious]
energy: medium
pace: medium
tags: [ascii, reveal, intro, grid, transition, glow, trail, matrix]
---
## Look
A dark rounded panel filled with a faint grid of tiny ASCII-style glyphs (dots, slashes, percent signs) in indigo-blue. A glowing violet-white orb sweeps along an S-curve, and the cells behind it flip away like a dissolving signal, leaving the real panel underneath; the lagging edge crumbles in a deterministic cascade. In the sheet the end frames are nearly empty dark - the labeled panel is very dim - so the 'reveal' is subtle.

## How it's built
- DOM + GSAP; a deterministic grid of cells flipped by distance from the actor's path.
- Variables: label 'The reveal', accent green|blue|violet, trail_width narrow|wide.
- Envelope: IN_BASE 3.2s for the actor crossing, then an elastic HOLD (max(0, D - 3.2)), no OUT; never uses timeScale.
- The revealed panel drifts subtly while holding; 4.0s default.

## Use it for
- Intro/reveal of a title or product panel in a tech or AI video
- Chapter opener for a hacking/cybersecurity story
- Cinematic sweeping transition into a UI card
- Teaser for a reveal at the end of a hook

## Avoid when
- Light or colourful brands - it is dark and monochrome
- When the revealed label needs to be instantly readable (it is dim in the sample)

## Pairs with
- SFX: low digital riser while the orb travels, soft glitchy ticks as cells flip, shimmer/zap on the orb's pass, quiet 'lock' tone at the end.
- Looks: ascii-render-pass, halftone-dissolve, ordered-dither-pass
