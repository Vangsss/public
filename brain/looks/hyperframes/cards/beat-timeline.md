---
slug: beat-timeline
name: Beat Timeline
category: Motion & effects / Effects
kind: component
install: npx hyperframes add beat-timeline
duration_s: 5.5
aspect: fits host
tech: [gsap]
mood: [organised, techy, clean, structured]
energy: low
pace: medium
tags: [beats, list, timeline, agenda, steps, sequence, cues, process]
---
## Look
A near-black navy stage with a centred dark card where titled rows pop in one at a time with a sky-blue numbered circle, a white title and a small cue time underneath (Capture 01 0.00s, Draft 02, Review 03, Ship 04, Iterate 05). Rows enter on evenly spaced labels, hold together, then exit as a group. Calm, compact, monochrome with a pale-blue badge.

## How it's built
- DOM + GSAP master timeline paused and seeked; each row is pinned to a named label and enters exactly on that mark.
- Variables: beatCount 4 (clamped 2-6), interval 0.6s, labels 'One,Two,Three,Four'.
- 5.5s default; rows slide/fade in then exit with the group.
- It doubles as a readable template of the sequencing pattern (copy-and-own).

## Use it for
- Agenda or step list in an explainer ('1. Capture 2. Draft 3. Review...')
- Your editing workflow overview in a channel intro
- Chapter markers at the start of a long video
- Showing a pipeline of stages

## Avoid when
- Long lists (max 6 rows)
- Flashy, high-energy edits

## Pairs with
- SFX: soft ticks per row (stepping pitch), a light whoosh when the group exits, subtle riser under the build.
- Looks: pan-stations, chart-story, micro-transitions
