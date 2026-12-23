---
slug: lottie-character-walk
name: Lottie Character Walk
category: Blocks / -
kind: block
install: npx hyperframes add lottie-character-walk
duration_s: 7.5
aspect: 16:9 1920x1080
tech: [gsap]
mood: [friendly, clean, explanatory, light]
energy: low
pace: medium
tags: [character, lottie, walk, mascot, card, explainer, onboarding, 2d]
---
## Look
Clean off-white stage with a flat navy character that walks in from the left on a thin ground line and stops. It turns to point its arm at a light-grey card on the right with a red underline and the text 'Meet your guide' and a small grey description.

## How it's built
- Character body acting is a Lottie file (the 'lottie' library) played by seek time; the stage, card and ground are DOM animated with GSAP (power3/expo out).
- Variables: title='Meet your guide', body='Walks in on planted feet, then points the way.'.
- 7.5 s; feet are planted by design, no skating.
- Swap the Lottie JSON to change character; keep the same rig timing for the pointing pose.

## Use it for
- Mascot or 'guide' intro in an onboarding or tutorial video
- Product explainer that introduces a feature card with a character
- Kids/education content with a walking guide
- Step intro in a how-to series ('Step 1: meet your guide')

## Avoid when
- Realistic or premium cinematic edits
- Characters that need custom outfits without Lottie rework

## Pairs with
- SFX: soft footstep taps on each stride (~0.2-2.5 s), cloth swish, UI pop when the card appears, light whoosh on the point.
- Looks: hw-text-cloud, mk-specs-list, mk-progress-stat.
