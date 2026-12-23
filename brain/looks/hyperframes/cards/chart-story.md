---
slug: chart-story
name: Chart Story
category: Data & charts / Data
kind: component
install: npx hyperframes add chart-story
duration_s: 5.0
aspect: fits host
tech: [gsap]
mood: [clean, clear, corporate, modern]
energy: low
pace: medium
tags: [chart, stats, bars, line, donut, progress, callout, proof]
---
## Look
A very pale blue-white slide. Grey rounded bars grow from a baseline in reading order with Q1-Q5 labels fading in under them and values (12%, 28%, 45%, 61%) above; the emphasised last bar turns bold blue and a blue callout pill pops with '88%'. Calm, restrained, with one saturated accent against neutral grey.

## How it's built
- DOM + GSAP primitive with four chart forms: bars, line (with area fill), donut, progress bars.
- Variables: type bars|line|donut|progress, data '12, 28, 45, 64', labels 'Q1, Q2, Q3, Q4', emphasize 3 (index), unit '%', accent green|blue.
- Everything lands on the exact supplied values; callout pops and settles on the emphasised datum. 5.0s.
- Labels fade in reading order after the data marks.

## Use it for
- Showing a single growth number in a business/SaaS explainer
- Stat proof inside a product video ('88% faster')
- Chart insert in a finance or marketing recap
- Switching to a donut/progress form for a share breakdown

## Avoid when
- Needs more than ~6 data points or a branded theme (restyle needed)
- Cinematic, moody edits

## Pairs with
- SFX: bar-grow ticks with rising pitch, soft whoosh on the line draw, a pop/ding on the callout, quiet sub swell on the final hold.
- Looks: animated-bar-chart, conic-progress-ring, decline-chart
