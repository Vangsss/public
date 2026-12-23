---
slug: beat-accent
name: Beat Accent
category: Motion Scenes / -
kind: component
install: npx hyperframes add beat-accent
duration_s: 4
aspect: fits host
tech: [gsap]
mood: [punchy, hit, music-driven]
energy: high
pace: fast
tags: [beat, impact, flash, pulse, drop, sting, music-sync, accent]
---
## Look
On a dark navy card the word "DROP" sits in white; at the first frame a pink-magenta flash and thin ring burst around it, then it decays within a few frames while the text does a micro scale-pulse and quickly returns to rest. A small chromatic fringe is faintly visible on the text.

## How it's built
- GSAP: impact flash, micro scale-pulse on the subject and immediate decay for a single hit.
- Variables: `text` (BOOM), `flashColor` (accent), `intensity` (1).
- Place the timeline start exactly on the beat in your edit.
- 4 s, but the action is in the first ~0.3 s.

## Use it for
- Sync a word or logo to a drum hit or bass drop.
- Impact on the "reveal" of a price or product name.
- Beat-matched text in a lyric or hype edit.
- Emphasis punch on a key claim.

## Avoid when
- Calm, reflective pieces.

## Pairs with
- SFX: Bass hit or sub boom exactly on frame 0, short riser leading in, cymbal reverse optional.
- Looks: beat-pulse-background, logo-sting
