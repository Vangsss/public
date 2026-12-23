---
slug: variable-font-flex
name: Variable Font Flex
category: Motion Scenes / -
kind: component
install: npx hyperframes add variable-font-flex
duration_s: 3.5
aspect: fits host
tech: [gsap]
mood: [bold, elastic, playful]
energy: high
pace: fast
tags: [variable-font, flex, weight, width, kinetic-type, title, stretch, letters]
---
## Look
On a pale page the word "ELASTIC" lands letter by letter; each glyph starts hairline-condensed and blurred in a violet tint, flexes to black and extra-wide, and ends as solid heavy blue extended caps while font size eases inversely so the box holds.

## How it's built
- GSAP animating font-variation-settings (weight and width axes) per character with stagger.
- Font: Roboto Flex Variable; variables `text` (FLEX), `axis` (both), `stagger` (0.06), `accent`, `exit`.
- Needs the variable font loaded at render time.
- 3.5 s.

## Use it for
- Hype title reveal in a Short.
- Bold chapter title with an elastic feel.
- Kinetic typography for a music or lyric video.
- Brand name drop in an ad.

## Avoid when
- Long text; works best on one short word.

## Pairs with
- SFX: Rubber-band stretch whoosh, pop on settle.
- Looks: top-down-letters, text-stagger
