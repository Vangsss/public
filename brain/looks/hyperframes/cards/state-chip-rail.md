---
slug: state-chip-rail
name: State Chip Rail
category: Product Demo / -
kind: component
install: npx hyperframes add state-chip-rail
duration_s: 5.0
aspect: fits host
tech: [gsap]
mood: [techy, minimal, clean, calm]
energy: low
pace: medium
tags: [status, chips, progress, agent, workflow, pipeline, mono, states]
---
## Look
A thin horizontal rail of small uppercase mono chips (QUEUED, READING, SEARCHING, DRAFTING, DONE) in dim grey on near-black. The active chip lights up white with a blue-violet pill while finished chips dim and pending ones stay hollow; later, small badges (DRIVE, MAIL, CRM) pop in beside one state. Extremely quiet and small in frame.

## How it's built
- DOM + GSAP driving a seek-safe data-state snap machine on a cue schedule.
- Variables: states ('Queued,Reading,Drafting,Done'), times (blank = even rhythm), badge_state (1), badges, accent (green), exit (none).
- Default 5 s; mono type, no external fonts or assets.
- Gotcha: chips are small, so scale up on 1080p or place over lower third.

## Use it for
- Visualising an AI agent's steps (reading, searching, drafting) in an AI-tool explainer.
- Order status or CI pipeline progression in a dev tutorial.
- Process timeline lower-third during voiceover.
- Showing integration badges connecting to a workflow.

## Avoid when
- It is the hero of the frame; too small and dim for that.
- Non-tech audiences who do not parse status jargon.

## Pairs with
- SFX: tiny soft tick on each state advance, subtle pop for each badge, light done chime on the last state.
- Looks: typed-prompt, telemetry-hud, ai-chat-reveal
