---
slug: type-match-cut
name: Type Match Cut
category: Motion & effects / Effects
kind: component
install: npx hyperframes add type-match-cut
duration_s: 4
aspect: fits host
tech: [gsap]
mood: [sleek, product, confident]
energy: medium
pace: medium
tags: [match-cut, headline, split-text, panel, editor, product-reveal, transition, gsap]
---
## Look
On a black frame two white bold lines, "Ideas become" above and "motion" below, hold apart; a tiny white slit opens between them and grows into a light editor window with a violet play button on a dark preview. The panel scales up until it fills the frame while the words slide off opposite edges. Dark-to-light, smooth ease.

## How it's built
- GSAP timeline with a headline split vertically around a growing panel; has a canvas dependency for the panel art.
- Variables: `text` ("Meet the new editor"), `accent` (green); the sheet shows violet, so check accent mapping.
- The panel is a generated mock app UI; replace with your screen recording or image.
- 4 s duration.

## Use it for
- Hook line that opens into a product screen recording.
- "Meet the new X" feature announcement in a SaaS update video.
- Transition from a headline straight into a demo.
- App-launch teaser on Reels.

## Avoid when
- Long headlines; the split needs two short lines.

## Pairs with
- SFX: Rising whoosh as the panel grows (~0.8-1.6 s); Deep soft hit when it fills the frame.
- Looks: zoom-through-transition, browser-device-stage
