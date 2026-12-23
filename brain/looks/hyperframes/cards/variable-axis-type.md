---
slug: variable-axis-type
name: Variable Axis Type
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add variable-axis-type
duration_s: 1.6
aspect: fits host (component; preview shown 16:9)
tech: [gsap]
mood: [bold, modern, dynamic, dark, impactful]
energy: medium
pace: fast
tags: [variable-font, weight, width, axis, headline, emphasis, morph, roboto-flex, impact]
---
## Look
A single locked line, 'IMPACT', in white on a dark navy card with a glow. It morphs from a narrow, ultra-bold width to a wide, lighter width (or weight from 200 to 900) in a quick, decisive beat over 1.6 s; the sheet shows it narrow-and-heavy in frame one and widening through the rest.

## How it's built
- DOM + GSAP, 1.6 s, Roboto Flex variable font (needs wght/wdth axes available).
- Variables: text ('IMPACT'), axis (wght default / wdth), fromValue 200, toValue 900.
- Palette #f8fafc / #0b1120.
- The line is locked in size so surrounding layout doesn't reflow.

## Use it for
- Emphasis beat on a key word in a fast explainer.
- Title hit that breathes rather than slams.
- Beat-synced word pulse in a short.
- Typography-forward intro for a design or fashion channel.

## Avoid when
- Fonts without variable axes.
- Long lines.

## Pairs with
- SFX: Tonal swell or riser through the morph; Short impact hit at the end of the morph; Subtle whoosh.
- Looks: weight-wave, tracking-in
