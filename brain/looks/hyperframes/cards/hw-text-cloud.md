---
slug: hw-text-cloud
name: Speech Bubble
category: Blocks / -
kind: block
install: npx hyperframes add hw-text-cloud
duration_s: 6.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [handmade, casual, comic, light]
energy: low
pace: medium
tags: [speech-bubble, handwritten, caption, comic, dialogue, caveat, typing, overlay]
---
## Look
Hand-drawn speech bubble in a sketchy dark outline on pale, with a cream fill and a tail on the lower left. The outline draws on first, the paper fill fades in, and handwritten text 'what are you looking at?' types out per character. The bubble wobbles subtly like boiling line art.

## How it's built
- DOM + SVG + GSAP; outline stroke draws on, fill fades in (power2), text types per character in Caveat.
- 6 s; tail position and text are editable in the HTML (no exposed variables).
- Light #f4f2ec paper tone with #26241f ink; looks best over light or mid backgrounds.
- Boil effect re-jitters the stroke each few frames.

## Use it for
- Comic-style reaction caption on a pet, prank or funny B-roll clip
- Speaking bubble above a cutout character in an explainer
- Meme-like text pop-in for a Shorts or Reel
- Tutorial callout pointing to an element on screen via the tail

## Avoid when
- Corporate and cinematic edits
- Long dialogue; bubble is small

## Pairs with
- SFX: scratchy pen draw, soft pop as fill fades in, typewriter or tiny pencil ticks per character, cartoon blip at the end.
- Looks: hw-frame, hw-pipeline, lottie-character-walk.
