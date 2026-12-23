---
slug: comparison-split
name: Comparison Split
category: Motion & effects / Effects
kind: component
install: npx hyperframes add comparison-split
duration_s: 4.0
aspect: fits host
tech: [gsap]
mood: [clear, clean, technical, dark]
energy: medium
pace: medium
tags: [comparison, split, wipe, manual-vs-automated, divider, before-after, dark, vertical-or-horizontal]
---
## Look
A dark navy stage with a muted grid panel labelled MANUAL on the right. A bright vertical divider with a round white handle starts at the left edge and sweeps right, revealing a vivid slate-blue AUTOMATED panel behind it; a browser-window wireframe card straddles the line. It rests at the configured split, then the whole thing fades dim at the very end. Greys, navy, white divider.

## How it's built
- DOM + GSAP; muted before panel stays as the base, vivid after panel wipes over it, persistent divider marks the clip boundary.
- Variables: split 50 (0-100%), orientation horizontal|vertical, labelA 'Before', labelB 'After' (the sample shows Manual/Automated).
- 4.0s; baked demo art (use before-after-wipe for real content slots).
- Holds the final split so it stays readable during a long voiceover.

## Use it for
- Manual vs automated workflow comparison
- Old vs new tool or cost vs value comparisons
- Showing a treatment contrast (graded vs ungraded)
- Pitch deck style 'with us / without us'

## Avoid when
- Custom footage - the art is baked in; use before-after-wipe
- Bright pastel brands

## Pairs with
- SFX: whoosh swipe with the divider, soft clicky tick at the rest position, low pad underneath.
- Looks: before-after-wipe, iris-reveal, directional-wipe
