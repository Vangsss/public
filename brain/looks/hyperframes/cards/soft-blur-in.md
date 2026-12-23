---
slug: soft-blur-in
name: Soft Blur In
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add soft-blur-in
duration_s: n/a
aspect: fits host (component; preview shown 16:9)
tech: []
mood: [cinematic, soft, moody, premium, calm]
energy: low
pace: slow
tags: [blur-in, headline, reveal, lift, subtitle, stat, scene-intro, cinematic, soft]
---
## Look
A dark slate gradient scene with a soft blue glow at upper-left; a tiny cyan eyebrow label (MOTION PRIMITIVE), a heavy white multi-line headline ('Soft blur reveals that feel cinematic.') and a grey subline lift in from slightly below while the blur clears. The first sampled frame is empty, then the text appears and holds, left-aligned.

## How it's built
- DOM with CSS variables on opacity, blur and a short lift; no libraries in the tech list.
- Variables: distance (close 14 px / standard 28 px / far 52 px), direction (up / down), blur (soft / standard / heavy).
- The glow and gradient background belong to the preview, the component is the text reveal only.
- Duration from the host clip.

## Use it for
- Scene intros for titles, labels and stats in a documentary or explainer.
- Product UI callout text over a screen recording.
- Caption blocks that should arrive softly.
- Lower-energy alternative to a slam for a headline plus subtitle.

## Avoid when
- High-energy hype cuts.
- Tiny text where blur hides it too long.

## Pairs with
- SFX: Airy pad or low swell; Very soft whoosh at the start; Nothing on the hold.
- Looks: focus-blur-resolve, titlecard-calm
