---
slug: perspective-marquee
name: Perspective Marquee
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add perspective-marquee
duration_s: n/a
aspect: fits host (component; preview shown 16:9)
tech: []
mood: [graphic, modern, playful, bold, techy]
energy: medium
pace: medium
tags: [marquee, ticker, pills, 3d, perspective, loop, scroll, tags, strip]
---
## Look
A horizontal strip of black rounded pills with white caps (COMPONENTS, PRIMITIVES, TRANSITIONS, AGENTS) on light grey scrolls sideways in a tilted perspective, with items shrinking toward the horizon. The sheet shows the pills at different horizontal offsets in each frame, always filling the width.

## How it's built
- DOM with CSS 3D perspective transforms animated by the host timeline; no libraries listed.
- Variables: tilt (flat / standard / steep), travel (short / standard / long), tone (ink / paper / accent), words (comma list).
- Palette #18181b / #fafafa / #34d399.
- Loops visually if travel matches the list width.

## Use it for
- Scrolling list of features, topics or sponsors in a promo.
- Chapter-index strip at the start of a long video.
- Social-proof logo/tag strip in an ad.
- Background motion strip under a title.

## Avoid when
- When text must be readable at a glance: pills move continuously.
- Vertical formats without re-layout.

## Pairs with
- SFX: Smooth pass-by whoosh or tape-slide sound; Light rhythmic tick per item; Low synth bed.
- Looks: news-ticker, per-word-rise
