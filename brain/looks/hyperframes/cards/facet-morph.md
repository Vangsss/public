---
slug: facet-morph
name: Facet Morph
category: Motion Scenes / -
kind: component
install: npx hyperframes add facet-morph
duration_s: 5
aspect: fits host
tech: [gsap]
mood: [abstract, sculptural, modern]
energy: medium
pace: slow
tags: [low-poly, morph, shape, abstract, facets, 3d-look, logo, silhouette]
---
## Look
A faceted low-poly mass with light lavender planes on the upper left and charcoal shading lower right floats on a pale grey page and slowly reshapes between three silhouettes (blob, mark, badge); each facet re-shades as its vertices move.

## How it's built
- 36 SVG triangles with flat shading recomputed from vertex positions every frame in GSAP.
- Variables: `forms` ("blob,mark,badge"), `hold_last` (true), `accent`, `exit`.
- Silhouettes are authored vertex sets; edit to match your logo.
- 5 s.

## Use it for
- Abstract logo morph for a brand intro.
- Backdrop mascot-like shape in a design talk.
- Transitions between concept stages (idea to product).
- Interlude visual in a music or ambient edit.

## Avoid when
- Videos needing literal imagery.

## Pairs with
- SFX: Soft morph whoosh, glassy shimmer on each shape change.
- Looks: stop-motion-cadence, locked-nucleus-orbit
