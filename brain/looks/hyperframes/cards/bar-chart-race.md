---
slug: bar-chart-race
name: Bar Chart Race
category: Data & charts / Data
kind: block
install: npx hyperframes add bar-chart-race
duration_s: 12.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [editorial, bold, clean, data-driven]
energy: medium
pace: medium
tags: [bar-chart-race, ranking, time-series, comparison, leaderboard, data-viz, overtake, year-counter]
---
## Look
An off-white editorial slide with the title 'Streaming Subscribers by Service' top-left and a big year counter (2019...2024) top-right. Six ranked horizontal bars in near-black grow and re-sort as the years advance, the leader coloured vermilion red (#c8452d) with a value at its tip, while the axis rescales. The accent hands over to whoever leads - Ferry, then Northwind, then Cobalt. Newspaper-like, high contrast, clean sans.

## How it's built
- DOM + GSAP; a single 'driver' tween (t 0 to RACE_SECONDS, ease none) interpolates the series and re-ranks bars each frame.
- Variables: title, subtitle, periods '2019, 2020, ... 2024', series as 'Name: v1, v2, ...' lines; values are placeholder data.
- 12.0s 1920x1080; rescaling axis and accent handover are computed, so any dataset of similar size works.
- Replace 'Placeholder data' footnote with real source.

## Use it for
- 'Who was biggest over time' ranking story (YouTubers, brands, console sales, countries)
- Explainer segment on market share changes
- Data-journalism style YouTube video
- Recap/Year-in-review videos with ranked categories

## Avoid when
- Datasets with more than about 6 series or irregular periods
- Short-form vertical without re-layout

## Pairs with
- SFX: low tick or soft whoosh for each year change, little swoosh when bars overtake, light riser as the race accelerates, a soft hit when the final leader locks.
- Looks: data-chart, chart-story, mk-line-graph
