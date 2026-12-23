---
slug: count-up
name: Count Up
category: Motion Scenes / -
kind: component
install: npx hyperframes add count-up
duration_s: 3
aspect: fits host
tech: [gsap]
mood: [confident, data, clean]
energy: medium
pace: medium
tags: [counter, count-up, stat, metric, kpi, number, ease, revenue]
---
## Look
A dark panel on near-black shows a lavender "$12,500+" that eases from $1,567 upward, slowing at the end and landing with a restrained scale pulse. Small dollar sign and plus accent glyphs, a very quiet violet glow above.

## How it's built
- GSAP tweens a number with formatted output; ease-out with a small scale pulse at end.
- Variables: `start` (0), `end` (100), `prefix`, `suffix` (%), `accent` (green).
- Set prefix `$` and suffix `+` for the sheet look.
- 3 s.

## Use it for
- Revenue or view-count reveal in a recap video.
- Percentage improvement stat in an ad.
- Download/user count in an app promo.
- Milestone beat in a "how I grew" story.

## Avoid when
- Non-numeric claims.

## Pairs with
- SFX: Rapid ticking that decelerates with the ease, ding or thump on landing.
- Looks: number-wheel, number-pop-in
