---
slug: cursor-annotate
name: Annotate Cursor
category: Cursors / -
kind: component
install: npx hyperframes add cursor-annotate
duration_s: 2.95
aspect: fits host
tech: []
mood: [editorial, helpful, clean, friendly]
energy: low
pace: medium
tags: [annotation, marker, circle, underline, arrow, highlight, chart, pen]
---
## Look
A light grey page with a white analytics card (weekly signups 12,480, bar chart with one dark 'Launch' bar and a +184% label). A red-pink marker pen glides in, touches down and hand-draws a loose oval around the +184% callout; the ink is tapered, thicker where the pen slows. Then the pen lifts, steps clear and the circle stays, ending static. Neutral greys with a single rose (#f43f5e) accent.

## How it's built
- DOM + GSAP sub-composition; the ink path is revealed by the same path length the nib follows so pen and stroke stay locked.
- Variables: shape circle|underline|arrow, color '#f43f5e', target_x/y/w/h in % of host box (defaults 40,38,20,16).
- Envelope 2.95s: glide 0-0.5, draw 0.7-1.8, lift, exit last 0.35s; shorter durations compress evenly.
- Overlays on a host - the chart card here is a demo background.

## Use it for
- Highlighting a key number on a dashboard or analytics screenshot
- Tutorial: circle the button or setting viewers should click
- Explainer pointing at part of a diagram or chart
- Creator-style annotation over a screen recording

## Avoid when
- You want a loud, attention-grabbing callout - this is gentle
- Precise boxes on moving footage - it targets a static region

## Pairs with
- SFX: soft pen-on-paper scribble sound across the draw, tiny pen-tap on touch-down, light pop when the circle completes.
- Looks: hw-callout-circle, hw-arrow, cursor-zoom-follow
