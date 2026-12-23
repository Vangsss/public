---
slug: pan-stations
name: Pan Stations
category: Motion & effects / Camera
kind: component
install: npx hyperframes add pan-stations
duration_s: 4.0
aspect: fits host
tech: [gsap]
mood: [techy, smooth, product, tour]
energy: medium
pace: medium
tags: [pan, features, stations, tour, carousel, steps, feature-list, horizontal]
---
## Look
A dark navy wide band holding a continuous row of rounded 'FEATURE STATION' cards (numbered 01-05: Discover, Compose, Polish, Publish, Measure), each with a green rounded-square letter badge, a bold white label and skeleton bars, tinted with a green-blue glow. The camera pans laterally, dwells on each station for about 0.6s, then glides to the next and finally settles on the last. Navy, mint-green and white.

## How it's built
- DOM + GSAP; a wide strip translated horizontally with a steady dwell at each stop (the pause cadence is the key).
- Variables: stationCount 4 (sample shows 5), labels 'Capture,Edit,Render,Share', dwell 0.6s.
- 4.0s default; stretch the duration for more stations.
- Can read as 'exhibit' (features) or 'agitate' (broken tools) depending on copy.

## Use it for
- Product feature tour: 'Capture, Edit, Render, Share' in a SaaS promo
- Workflow steps (e.g. your editing pipeline) in a channel intro
- Roadmap or process walkthrough in a business explainer
- Cross-shelved use: pan across broken tools to agitate a problem

## Avoid when
- Longer than ~6 stations - dwell gets short
- Vertical layouts unless you rebuild the strip

## Pairs with
- SFX: soft whoosh for each pan, light tick/click on each dwell landing, a small success chime on the final station.
- Looks: scroll-camera-story, push-in, beat-timeline
