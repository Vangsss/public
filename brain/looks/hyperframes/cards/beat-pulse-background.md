---
slug: beat-pulse-background
name: Beat Pulse Background
category: Motion Scenes / -
kind: component
install: npx hyperframes add beat-pulse-background
duration_s: 4
aspect: fits host
tech: [gsap]
mood: [pulsing, club, energetic]
energy: high
pace: fast
tags: [beat, background, pulse, glow, music-sync, audio-reactive, rhythm, backdrop]
---
## Look
A dark backdrop with a large purple glow that swells brighter and more saturated on each supplied beat time and then dims, the glow sitting upper centre with a hard dark lower region in the sheet crop. Accent options are green, violet and sky blue.

## How it's built
- GSAP pulses glow intensity and saturation on a supplied beat grid.
- Variables: `beats` ("0.5,1.0,...,3.5" seconds), `accent` (green), `intensity` (subtle).
- Feed beat times from your track's BPM; deterministic, not audio-reactive.
- 4 s.

## Use it for
- Background for music-video lyric or title sections.
- Beat-synced intro for a gaming or music channel.
- Pulse behind a speaker clip with music bed.
- Hype montage under text.

## Avoid when
- Silent or speech-heavy sections.

## Pairs with
- SFX: Kick or bass pulse on each beat time, with a hi-hat layer.
- Looks: beat-accent, aurora-drift
