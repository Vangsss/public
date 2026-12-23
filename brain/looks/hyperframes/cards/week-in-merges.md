---
slug: week-in-merges
name: Week in Merges
category: Data & charts / Data
kind: block
install: npx hyperframes add week-in-merges
duration_s: 16.0
aspect: 4:5 1080x1350
tech: [gsap]
mood: [tech, minimal, editorial, playful]
energy: medium
pace: medium
tags: [github, pull-requests, avatar-race, leaderboard, engineering, week-recap, bounce, portrait]
---
## Look
A white portrait (4:5) editorial layout, 'Pull requests merged this week' with a small ACME eyebrow, date range and '12 PRs' total. Five rows (Ada 12 merges, Bao 7, Cam 4, Dee 2, Eli 1) each hold a circular avatar bouncing left-right across its row; the top author is dark grey while others are lighter grey, and speed is proportional to merge count. Black on white, very sparse; avatars continuously ping-pong.

## How it's built
- DOM + GSAP with a single driver tween (t 0 to DURATION, linear), so avatar positions are computed per frame from time and speed.
- Variables include eyebrow, title, period, total, footer, source and per-author data (names, counts, avatars).
- 16.0s, 1080x1350 (4:5); font is system sans.
- Ping-pong speed encodes data - viewers read it as 'who is busiest'.

## Use it for
- Engineering team weekly recap or dev-rel update
- GitHub/OSS contributor activity video
- Instagram/LinkedIn 4:5 stat post
- Any ranking where activity level = speed (sales calls, commits, posts)

## Avoid when
- Precision comparisons - speed is hard to read exactly
- Landscape-only deliverables (it is 4:5)

## Pairs with
- SFX: soft rhythmic bounce ticks (faster for busier rows), a light tick when each avatar turns, quiet loop bed.
- Looks: bar-chart-race, avatar-cloud, notification-pileup
