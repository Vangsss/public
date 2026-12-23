---
slug: telemetry-hud
name: Telemetry HUD
category: Product Demo / -
kind: component
install: npx hyperframes add telemetry-hud
duration_s: 4.5
aspect: fits host
tech: [gsap]
mood: [techy, precise, futuristic, minimal]
energy: low
pace: medium
tags: [hud, telemetry, debug, readouts, brackets, mono, overlay, fps]
---
## Look
Four thin white corner brackets draw on around a dim centered card (skeleton lines) on a near-black navy frame. In the corners, tiny mono label:value readouts (BUILD, HEAP, FPS, FRAMES, LATENCY) tick from '--' to values; one value (FPS 59.94) is accented in violet-blue. The centre subject never moves, so the HUD is the only motion.

## How it's built
- DOM + GSAP; brackets draw on, values tick on cues (comma-separated), one readout emphasised.
- Subject is a slot placed in the host doc; the HUD does not touch it.
- Variables: readouts ('fps:59.94,latency:11.8 ms,gpu:...'), emphasize (0), cues, accent (green), exit (none).
- Default 4.5 s; mono type.

## Use it for
- Overlay on a benchmark, performance or game-engine demo.
- Making a screen recording look like an instrument read-out.
- Sci-fi / tech intro framing a product shot.
- Developer tool review with live stats.

## Avoid when
- Portrait-first phone edits; corner readouts get tiny.
- Non-technical subjects where jargon reads fake.

## Pairs with
- SFX: light digital blips as each readout ticks, faint bracket draw-on zip, soft low hum bed under hold.
- Looks: segmentation-flood, vfx-text-cursor, state-chip-rail
