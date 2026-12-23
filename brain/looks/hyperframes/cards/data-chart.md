---
slug: data-chart
name: Data Chart
category: Data & charts / Data
kind: block
install: npx hyperframes add data-chart
duration_s: 15.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [editorial, journalistic, calm, authoritative]
energy: low
pace: medium
tags: [bar-line-chart, nyt-style, serif, revenue, conversion, dual-axis, data-viz, journalism]
---
## Look
A warm off-white page titled 'Monthly Revenue vs. Conversion Rate' in a Libre Baskerville serif with a small legend and subtitle. Six dark-grey bars (Jan-Jun) rise in a stagger with dollar value labels, then a thin blue line with dots draws across with percentage labels; baseline and tiny month labels appear first. Quiet New York Times-style typography, no flashy colours.

## How it's built
- DOM + GSAP, 15.0s 1920x1080; chart is hand-built from divs/SVG with staggered tweens.
- Fonts: Libre Baskerville and Libre Franklin loaded from Google Fonts (needs network at render or local copy).
- No registered variables - edit data, labels and colours (#326FA8 accent) in the HTML.
- Value labels sit close together - check collisions when you change data.

## Use it for
- Data segment in a business or finance explainer
- Newsroom-style 'revenue vs. conversion' type story
- Quarterly performance insert for a company update
- Lecture or education video with combined bar and line

## Avoid when
- Short-form punchy edits - the pace is slow
- When you need a dark, high-energy look

## Pairs with
- SFX: soft tick per bar, light line-draw whoosh, minimal click as each data point lands, low ambient bed.
- Looks: bar-chart-race, mk-line-graph, chart-story
