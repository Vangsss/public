---
slug: nyc-paris-flight
name: NYC Paris Flight
category: Showcases / -
kind: block
install: npx hyperframes add nyc-paris-flight
duration_s: 6.0
aspect: 16:9 1920x1080
tech: [audio, gsap]
mood: [clean, apple-like, informative, polished]
energy: medium
pace: medium
tags: [map, flight, route, travel, plane, sfx, apple-style, geography]
---
## Look
A light grey world map with a frosted white title card reading 'NEW YORK TO PARIS' in heavy black with 'TO' in Apple blue and a small '5,837 km compressed' line. A blue plane icon takes off from a New York pin and flies a glowing blue arc over the Atlantic to Paris, a hand-drawn red circle pops around the destination and an 'ARRIVED' tag lands. Minimal Apple-like palette: light grey, white, blue, one red accent.

## How it's built
- DOM + GSAP with an inline SVG route path and bundled sound effects (audio track); 6 s at 1920x1080.
- No variables; edit city names, coordinates and distance in the source.
- Plane follows the path with tangent rotation; red circle is a drawn SVG scribble with a landing pop.
- Map image attributed to OpenStreetMap/CARTO.

## Use it for
- Travel vlog or trip announcement showing a flight leg.
- Explainer for shipping routes, supply chains or expansion between two cities.
- Intro to a destination video: 'NYC to Paris in 6 seconds'.
- Business story: HQ to new office relocation.

## Avoid when
- Multi-leg or non-airline routes without editing the SVG path.
- Dark or gritty storytelling.

## Pairs with
- SFX: light takeoff whoosh/engine swell as the plane leaves, airy swish along the arc, pen-scribble on the red circle, soft landing pop/ding on ARRIVED (a track is bundled).
- Looks: north-korea-locked-down, apple-money-count, camera-dolly-zoom
