---
slug: north-korea-locked-down
name: North Korea Locked Down
category: Showcases / -
kind: block
install: npx hyperframes add north-korea-locked-down
duration_s: 7.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [serious, editorial, news, dramatic]
energy: medium
pace: medium
tags: [map, zoom, news, geopolitics, scribble, callout, red-wash, explainer]
---
## Look
A light grey OpenStreetMap-style map that starts wide over East Asia and zooms steadily into the Korean peninsula, with corner crop brackets. A red hand-drawn scribble circle appears around North Korea, a black 'LOCKED DOWN' speech-tag pops above it, and the whole map shifts to a pink-red wash. Pale grey to red, black label, news-explainer feel.

## How it's built
- DOM + GSAP, 7 s at 1920x1080; a map image zoomed with transform scale/translate plus an SVG scribble path drawn on.
- No variables; edit label text, circle position and the map image in the source.
- Red wash is an overlay fading in after the circle completes.
- Map attribution (OpenStreetMap/CARTO) appears bottom right, keep it.

## Use it for
- Geopolitics or news-explainer videos locating a country or region.
- Travel/documentary intro isolating where something happens.
- Data video that needs a 'zoom, circle, label' pattern for any location.
- Breaking-news style callouts in commentary channels.

## Avoid when
- Sensitive topics where a red wash tone is inappropriate.
- Needing a different region without swapping the map image and circle.

## Pairs with
- SFX: map-zoom whoosh, marker/scribble scratch while the circle draws, sharp pop/thud on the label, dark low sting under the red wash.
- Looks: mk-callout-highlight, rack-focus, camera-dolly-zoom
