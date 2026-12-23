---
slug: us-map-flow
name: US Flow Map
category: Data & charts / Data
kind: block
install: npx hyperframes add us-map-flow
duration_s: 12.0
aspect: 16:9 1920x1080
tech: [d3, gsap]
mood: [techy, glowy, dark, dynamic]
energy: medium
pace: medium
tags: [flow-map, arcs, routes, connections, logistics, network, us-map, origin-destination]
---
## Look
A dark navy frame titled 'Interstate Flow Connections' with a ghosted US silhouette. City dots with tiny labels (Seattle, SF, LA, Chicago, NYC, Austin, Miami...) appear, then glowing blue arcs sweep between them in sequence with bright travelling heads, building into a web of curves across the country. It holds on the finished network.

## How it's built
- D3 + GSAP; arcs are SVG paths animated with stroke-dashoffset and dot pulses (dots set at ~7.0s + i*0.1).
- 12.0s 1920x1080; no registered variables - cities and routes edited in HTML.
- Composable with us-map.
- Title is left-aligned top-left, different from the centred title of other maps.

## Use it for
- Shipping, travel or migration routes
- Network/CDN/data-centre footprint in a tech video
- Airline/route maps, supply chain stories
- Intro graphic for a 'connecting people' brand piece

## Avoid when
- Short clips - the build is gradual
- Anything where arcs must follow real geography precisely

## Pairs with
- SFX: rising shimmer or whoosh per arc, soft ping when an arc lands on a city, low synth bed building density.
- Looks: us-map-bubble, us-map, world-map
