---
slug: mk-emphasis-type
name: Background Emphasis Type
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add mk-emphasis-type
duration_s: 4
aspect: 16:9 1920x1080
tech: [gsap]
mood: [subtle, ambient, clean, editorial, airy]
energy: low
pace: slow
tags: [background-text, texture, emphasis, oversized, low-contrast, drift, ambient, typography, backdrop]
---
## Look
A pale grey-blue field with a giant low-contrast word 'EMPHASIS' cropped by the frame edges. It fades in over about 1 s and drifts slowly sideways for the whole hold, then fades out. The sheet shows only the ghosted word sliding left to right across frames.

## How it's built
- DOM + GSAP, 4 s: opacity to 1 over 1 s (power2.out), horizontal drift x +40 px with sine.inOut over the hold, fade out 0.5 s.
- The word is wider than the canvas on purpose (decorative); font from --mk-font.
- No declared variables; change the word and the colour contrast in the HTML.
- Place behind your subject or other text layers.

## Use it for
- Giant background word behind a talking head or product shot (e.g. 'LAUNCH').
- Texture layer under a chapter title.
- Brand-word wallpaper for quote or stat cards.
- Adds depth to a flat explainer scene.

## Avoid when
- As the only text; it is too faint.
- Busy backgrounds where the oversized word fights the content.

## Pairs with
- SFX: Subtle low pad or air rather than a hit; Soft whoosh on the fade-in; None needed on drift.
- Looks: soft-blur-in, titlecard-calm
