---
slug: us-map
name: US Map
category: Data & charts / Data
kind: block
install: npx hyperframes add us-map
duration_s: 12.0
aspect: 16:9 1920x1080
tech: [d3, gsap]
mood: [data, journalistic, cool, informative]
energy: low
pace: medium
tags: [us-map, choropleth, population, states, d3, legend, highlight, usa]
---
## Look
A navy-slate slide titled 'Population Density by State' with a smaller subtitle. State shapes pop in with a staggered reveal in a blue-to-magenta gradient (dense Northeast and California glow pink/purple, sparse Mountain West stays dark navy). Small value labels sit in each state and a gradient legend appears bottom-centre; a bright outline highlights California, then Texas in turn, then settles.

## How it's built
- D3 + GSAP; pure inline SVG paths coloured by a data-driven gradient scale.
- 12.0s 1920x1080, Inter font via Google Fonts; no registered variables - data and title are edited in the HTML.
- Composable with us-map-bubble and us-map-flow (same base map).
- Highlight stage cycles states using outlines - edit order to feature your own.

## Use it for
- US-centric stats video: population, politics, income, crime, internet speed by state
- Explaining regional differences in a news-style YouTube video
- Election or sales-by-state breakdown
- Infographic section in a business deck

## Avoid when
- Non-US content
- Small phones where state labels are tiny

## Pairs with
- SFX: soft cascading ticks as states pop, a subtle swoosh for the legend, a soft whoosh/ping for each highlighted state.
- Looks: us-map-hex, us-map-bubble, world-map
