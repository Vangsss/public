---
slug: rgb-glitch-text
name: RGB Glitch Text
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add rgb-glitch-text
duration_s: n/a
aspect: fits host (component; preview shown 16:9)
tech: []
mood: [glitchy, digital, edgy, gaming, aggressive]
energy: high
pace: fast
tags: [glitch, rgb-split, chromatic, text, jitter, cyberpunk, short-burst, title, effect]
---
## Look
Three stacked copies of a word ('GLITCH') in white, red (#ef4444) and cyan (#22d3ee) jitter briefly out of register, creating a controlled RGB-split glitch window. The contact sheet frames are almost black with only a tiny, dim label visible, so the effect is not legible in the samples; by design it is a short burst, not a continuous loop.

## How it's built
- DOM + CSS custom properties (--hf-glitch-r...) tweened by the host timeline for a short window; no libraries listed.
- Variables: text (default 'GLITCH', max 24 chars), intensity (subtle / standard / extreme), tone (ink / paper / accent).
- Colours #18181b / #ef4444 / #22d3ee / #fafafa / #34d399.
- Component has no own size or duration; it takes both from the host composition.
- Gotcha: the glitch window is brief, place it where the beat lands.

## Use it for
- Title hit on a gaming or cyber-themed video at the drop.
- Error/'system failure' beat in a tech joke.
- Replace a hard cut with a glitchy text pop at the scene change.
- Short hook word in the first second of a short.

## Avoid when
- Clean corporate pieces.
- Long captions; the RGB split hurts readability.

## Pairs with
- SFX: Digital glitch stutter or data-corruption burst; Static/crackle hit on the jitter window; Short bass drop or hit at the onset.
- Looks: scan-band, glitch
