---
slug: snow
name: Snow
category: Blocks / -
kind: block
install: npx hyperframes add snow
duration_s: 6.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [wintry, calm, cozy, atmospheric]
energy: low
pace: slow
tags: [snow, overlay, winter, particles, holiday, seek-safe, gsap, scene]
---
## Look
Dusk-blue sky with a flat layered pine forest and pale mountains at the bottom, big white sans title 'Winter release' and a small grey subline 'Offline sync, shared folders and a faster search.' centred. White flakes of different sizes drift down slowly; the frame centre is kept clear by a radial mask.

## How it's built
- DOM + GSAP: flakes are pooled elements whose size, speed and opacity are correlated per flake (bigger = faster and brighter) for depth, all computed from seek time, so it is deterministic.
- Variables: density=sparse (or dense), speed=calm.
- 6 s; designed as an overlay layer: remove the demo title/forest and put it on top of your own scene.
- Radial mask keeps the centre clear for text.

## Use it for
- Winter or holiday overlay on vlogs, ads and release announcements
- Seasonal greeting card or end-of-year recap intro
- Snowy depth over a cabin or travel B-roll
- Ambient overlay for a product 'winter release' / sale video

## Avoid when
- Non-seasonal pieces
- Footage that already has snow or rain

## Pairs with
- SFX: soft wind bed, sleigh-bell sparkle at the title, hush/air texture, quiet felt-piano pad; keep very soft.
- Looks: starfield, aurora.
