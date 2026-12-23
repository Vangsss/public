---
slug: spain-map
name: Spain Map
category: Data & charts / Data
kind: block
install: npx hyperframes add spain-map
duration_s: 12.0
aspect: 16:9 1920x1080
tech: [d3, gsap]
mood: [informative, journalistic, warm, dark-ui]
energy: low
pace: medium
tags: [map, spain, choropleth, gdp, d3, regions, legend, europe]
---
## Look
A deep navy slate background titled 'PIB per capita por Comunidad Autonoma'. Spain's autonomous communities appear with a staggered reveal, shaded from dark red to orange to bright yellow (Madrid pops in yellow); small value labels sit inside regions and the Canary Islands float bottom-left. A horizontal red-to-yellow legend fades in at the bottom, then everything holds. Spanish text.

## How it's built
- D3 + GSAP, inline SVG; d3 conic conformal projection for Spain, per-region fills by data value.
- 12.0s 1920x1080, Inter font; no registered variables - data/regions edited inside the HTML.
- Staggered path reveals then legend; the map is only about a third of frame width in the preview.
- Title/subtitle are in Spanish; translate.

## Use it for
- Regional economic or demographic breakdown of Spain
- Travel/politics/culture video about Spain's regions
- Data journalism on regional differences
- Language-learning or geography content

## Avoid when
- Non-Spain geography - use us-map or world-map
- When you need the map large and readable on phones

## Pairs with
- SFX: soft cascade ticks as regions pop, subtle whoosh into the legend, calm pad underneath.
- Looks: world-map, us-map, us-map-bubble
