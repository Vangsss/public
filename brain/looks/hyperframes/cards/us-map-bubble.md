---
slug: us-map-bubble
name: US Bubble Map
category: Data & charts / Data
kind: block
install: npx hyperframes add us-map-bubble
duration_s: 12.0
aspect: 16:9 1920x1080
tech: [d3, gsap]
mood: [data, calm, cool, dark]
energy: low
pace: medium
tags: [us-map, bubble-map, cities, population, proportional-circles, callouts, d3, usa]
---
## Look
A dark navy slide 'Top 20 US Cities by Population' over a faint ghosted US silhouette. Translucent blue circles scale up on the cities in staggered order with the largest (New York, then LA, Chicago, Houston) clearly bigger; thin leader lines carry small name-and-value callouts out to the margins. Mostly blue on navy, low contrast and quiet.

## How it's built
- D3 + GSAP; bubbles sized proportionally to value, callouts slide in about 3.9s.
- 12.0s 1920x1080; no registered variables, edit cities and values in the HTML.
- Composable with us-map as the base layer.
- Callout text is small - restyle for mobile.

## Use it for
- Top cities / market locations story
- Store/office/customer footprint in a brand video
- Population or economy explainers
- Geo breakdown of viewers/subscribers for a channel recap

## Avoid when
- When you need precise state geometry - the map is a faint backdrop
- Colourful, upbeat tone

## Pairs with
- SFX: soft bubble pops sized by volume (low for big circles), subtle whoosh for callouts, calm pad.
- Looks: us-map, us-map-flow, us-map-hex
