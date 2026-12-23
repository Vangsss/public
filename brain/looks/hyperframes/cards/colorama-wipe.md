---
slug: colorama-wipe
name: Colorama Wipe
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add colorama-wipe
duration_s: n/a
aspect: fits host (preview is portrait 9:16)
tech: [canvas]
mood: [cinematic, glossy, premium, retro-AE, bold]
energy: medium
pace: medium
tags: [headline-reveal, wipe, canvas, blur, colour-map, after-effects, shiny-wipe, text-effect, title]
---
## Look
White bold Montserrat caps on black. The sheet shows the word 'COLORAMA' clipped at the frame edge in a portrait preview, empty at the start and end. In the effect itself a feathered, leaning wipe front crosses the text and blurs and colour-maps it as it passes, settles to clean type, then wipes off again, like the After Effects Compound Blur plus Colorama shiny wipe.

## How it's built
- Canvas effect over any text element: the source element is set visibility:hidden (layout untouched) and two canvases paint the effect over its box.
- Root with data-composition-id must be the positioning context; canvas resolution scale defaults to 0.5 (use 1 for hero type over ~600 px).
- Blur levels are drawn with ctx.filter = blur(...), so Chrome-based render is required.
- No declared variables; options live in the doc's config block (scale, feather, lean, palette).
- Gotcha: the preview crops the word in portrait, so check text width against your aspect.

## Use it for
- Cinematic title reveal in a film-style intro or channel trailer.
- Product-name reveal on dark background in a premium ad.
- Opening title for a music or lifestyle video.
- Section title card with a polished, glossy feel.

## Avoid when
- Light backgrounds or tiny text; the effect is for big type.
- Fast-paced edits that cannot hold the wipe for a second or more.

## Pairs with
- SFX: Cinematic swoosh or sweep riser across the wipe; Shimmer/glass shine at the colour-mapped front; Soft sub hit when the type settles.
- Looks: text-shimmer, scan-band
