---
slug: animated-bar-chart
name: Animated Bar Chart
category: Data & charts / Data
kind: component
install: npx hyperframes add animated-bar-chart
duration_s: n/a
aspect: fits host
tech: []
mood: [clean, editorial, minimal, neutral]
energy: low
pace: medium
tags: [bar-chart, chart, data-card, growth, percent, kpi, graph, grey]
---
## Look
A white rounded card on light grey titled 'Animated Bar Chart' with a large '+42%' top-right, seven dark-grey bars (Jan-Jul) and a faint grey curve line beneath. The bars grow up from the baseline in sequence with the line drawing in, then it holds static. Monochrome, no accent colour; generic placeholder styling.

## How it's built
- Plain HTML/CSS component driven from a paused GSAP timeline you author; no tech tagged and no variables.
- Data and labels are hard-coded in the markup - edit the bar heights directly.
- Default styling is neutral grey; recolour via CSS variables (--accent).
- Duration n/a (host defines it); the preview is about 3s.

## Use it for
- A quick growth stat in a business explainer ('up 42% since January')
- Slide-style data insert in a YouTube channel recap
- Monthly performance recap for social
- Background chart behind a stat voiceover

## Avoid when
- Bespoke branded charts - use chart-story or data-chart instead
- Long data sets, it is a small seven-bar card

## Pairs with
- SFX: soft bar-pop ticks (rising pitch) as bars grow, light whoosh for the line draw, small confirm blip on the callout.
- Looks: chart-story, mk-line-graph, conic-progress-ring
