---
slug: us-map-hex
name: US Hex Grid Map
category: Data & charts / Data
kind: block
install: npx hyperframes add us-map-hex
duration_s: 10.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [playful, data, warm, clean]
energy: low
pace: medium
tags: [hex-map, tile-grid, us-states, income, choropleth, amber, cartogram, usa]
---
## Look
A navy slide 'Median Household Income by State' (the sheet reads 'Stat' at first) with each US state shown as an equal-size hexagon in a tile-grid layout. Hexes pop in with a ripple, coloured from dark brown through amber to pale cream by value, each carrying a two-letter code; a gradient legend appears bottom-left. Golds against dark navy; a clean pseudo-map.

## How it's built
- DOM/SVG + GSAP (no d3 tag), staggered fromTo reveals for each hex.
- 10.0s 1920x1080, Inter; no registered variables - edit state values in the HTML.
- Equal-weight hexes avoid big-state bias; small states (RI, DC) remain readable.
- Amber palette is set in CSS; change for other topics.

## Use it for
- State-by-state rankings (income, tax, rent, voting)
- Explainers that need every state equally readable
- Light data-journalism segment in a YouTube video
- Infographic opener for a US-centred story

## Avoid when
- When geographic shape matters (it is a cartogram)
- International data

## Pairs with
- SFX: cascading soft ticks as hexes pop (pitch rising by value), airy whoosh at the legend, subtle settle thud.
- Looks: us-map, us-map-bubble, spain-map
