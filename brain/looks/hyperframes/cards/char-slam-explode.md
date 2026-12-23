---
slug: char-slam-explode
name: Char Slam Explode
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add char-slam-explode
duration_s: 3.5
aspect: fits host (component; preview shown 16:9)
tech: [gsap]
mood: [impactful, dramatic, techy, punchy, dark]
energy: high
pace: fast
tags: [headline, impact, slam, explode, scatter, reassemble, shake, kinetic-type, hook]
---
## Look
Light-violet bold sans letters on a dark card ('Detonate' in the sheet) start scattered and rotated around the frame, then fly together and slam into the word with an overshoot and a short 3-frame landing shake. The sheet shows the scattered letters mid-air in frame one and the finished word from frame three, steady for the rest.

## How it's built
- DOM + GSAP, 3.5 s; glyphs are split spans with deterministic scatter positions (no Math.random, repeatable renders).
- Variables: text (default 'Impact'), accent (green / blue / violet), spread (tight / wild).
- Accent colours #71f5a7, #61a8ff, #b895ff on a dark panel (#f8fafc base).
- Timing: ~1.64 s scatter-hold-and-return, three explicit-frame landing shake, then a 0.4 s fade-and-scale-down exit; keep fps consistent with the host.

## Use it for
- Hook word in the first 1-2 s of a short ('STOP', 'BANNED').
- Headline hit when a key number or claim is revealed.
- Section title in a hype, gaming or reaction edit.
- Trailer-style title beat before a cut to action.

## Avoid when
- Calm brand or documentary pieces.
- Long phrases; the scatter reads as chaos beyond ~12 characters.

## Pairs with
- SFX: Whoosh-in as letters fly together; Heavy impact hit/boom at the slam landing (~1.5 s); Short rattle or glass-crack tail for the shake.
- Looks: headline-slam, rgb-glitch-text
