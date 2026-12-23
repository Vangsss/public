---
slug: conic-progress-ring
name: Conic Progress Ring
category: Data & charts / Data
kind: component
install: npx hyperframes add conic-progress-ring
duration_s: 4.0
aspect: fits host
tech: [gsap]
mood: [clean, techy, success, minimal]
energy: low
pace: medium
tags: [progress-ring, percentage, counter, gauge, completion, score, donut, metric]
---
## Look
A dark navy-black frame with a single thin mint-green ring (#35d6a0) in the centre and a white number inside. The ring sweeps clockwise from a partial fill while the number counts up in lockstep (46, 89, 92 in the sample, landing on its final value) and then holds. Minimal, green on dark, with a very subtle card edge.

## How it's built
- DOM + GSAP; a registered CSS percentage drives a conic-gradient frontier plus a radial mask for the ring cutout, and the centre count is derived from the same value each update, so they cannot drift.
- Variables: progress 0-100 (default 100), thickness 4-30 (% stroke, default 12), label '100' (centre count target).
- 4.0s; the sample appears to settle at 92 which means the label/progress were set below 100 in the preview.
- Fully deterministic and seekable.

## Use it for
- Score or completion moment: '92% satisfaction', 'uptime', 'battery'
- Loading/progress stinger in a tech video
- Result reveal in a quiz or benchmark video
- KPI for a podcast clip or short

## Avoid when
- Multiple metrics at once - it is one ring
- Bright/pastel branding without recolouring

## Pairs with
- SFX: rising whir under the count, ticking blips synced to the number, a clean 'success' chime on landing, light airy tail.
- Looks: star-rating-fill, mk-usage-arc, chart-story
