---
slug: paper-collage-reveal
name: Paper Collage Reveal
category: Motion & effects / Effects
kind: component
install: npx hyperframes add paper-collage-reveal
duration_s: 2.6
aspect: fits host
tech: [gsap, video]
mood: [handmade, editorial, tactile, cinematic]
energy: medium
pace: medium
tags: [paper, torn, collage, scrapbook, reveal, transition, title-card, texture]
---
## Look
The frame opens fully covered by an opaque patchwork of torn paper scraps in white, cream and kraft brown, each with a deckled edge, grain and a crisp cast shadow. They lift away one by one on seeded arcs, shadows growing as they rise, flying out to uncover a deep forest-green title card with faint topographic contour lines, a small caps eyebrow 'FIELD NOTES - EPISODE 03', a big serif 'Forty days on the Faroes' and 'A film by Maren Holm - 18 min'. Ends settled on the dark green card with cream type.

## How it's built
- DOM + GSAP (video listed because the slot can hold a muted video); each scrap has its own torn silhouette, grain and shadow.
- Content is a SLOT: <template data-slot="paper-collage-reveal-content"> at document level (img, muted video or HTML); the runtime wipes the host clip's children on mount.
- Variables: panels 6, tone mixed (paper tones), spread outward (scatter direction).
- 2.6s default; paper stays opaque throughout.

## Use it for
- Documentary/travelogue title reveal ('Forty days on the Faroes')
- Opening to a scrapbook-style vlog or travel film
- Chapter reveal in a handmade-feeling edit
- Product unboxing/brand story intro with a craft vibe

## Avoid when
- Tech/futuristic videos
- Fast hooks under 2s - the lift-away needs room

## Pairs with
- SFX: paper rustle and tear sounds as scraps lift, soft whooshes for each scatter, gentle thud/land of the title, warm acoustic sting.
- Looks: curtain-reveal, iris-reveal, drift-hold
