---
slug: world-map
name: World Map
category: Data & charts / Data
kind: block
install: npx hyperframes add world-map
duration_s: 14.0
aspect: 16:9 1920x1080
tech: [d3, gsap]
mood: [data, global, cool, calm]
energy: low
pace: medium
tags: [world-map, choropleth, gdp, countries, globe-inset, d3, natural-earth, legend]
---
## Look
A navy slide 'Global GDP per Capita' with a small subtitle. Countries light up in a staggered reveal from dark teal-green to bright cyan-white by value (US, Canada, Australia, Western Europe brightest), with a gradient legend bottom-right and a rotating globe inset and tooltip-style labels as per the description. It settles into a static choropleth.

## How it's built
- D3 (Natural Earth projection) + GSAP; countries are inline SVG paths coloured by data.
- 14.0s 1920x1080, Inter font; no registered variables - values and titles edited in the HTML.
- Country-by-country reveal, tooltips and a globe inset (not clearly visible in the sheet frames).
- Map occupies the middle band - there is plenty of dark margin.

## Use it for
- Global comparison stories (GDP, internet access, emissions, subscribers by country)
- Geopolitics or travel explainers
- Channel analytics: where viewers are located
- Intro for a world-tour or international expansion piece

## Avoid when
- Regional stories needing detail (use us-map or spain-map)
- Tiny countries are hard to see at default scale

## Pairs with
- SFX: soft ticks cascading across continents, whoosh sweep for the legend, low drone bed for gravitas.
- Looks: us-map, spain-map, us-map-flow
