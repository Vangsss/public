---
slug: before-after-wipe
name: Before After Wipe
category: Motion & effects / Effects
kind: component
install: npx hyperframes add before-after-wipe
duration_s: 4.0
aspect: fits host
tech: [gsap]
mood: [clean, clear, product, modern]
energy: medium
pace: medium
tags: [before-after, wipe, comparison, divider, slider, slots, redesign, reveal]
---
## Look
A white page with a faint wireframe card labelled BEFORE at top-right. A dark vertical divider with a round handle slides in from the left; behind it the AFTER layer (soft periwinkle gradient with lavender and blue accent bars) is revealed and an 'AFTER' pill appears top-left. The divider comes to rest at the configured split, leaving the two states side by side. Whites, lavender and indigo with a black divider.

## How it's built
- DOM + GSAP; the after slot is wiped over the before slot, a persistent divider rests at rest_split.
- Variables: label_a 'Before', label_b 'After', rest_split 50 (%), wipe_at 0.25s, accent green, exit none.
- Slots: [data-slot="before"] and [data-slot="after"] - replace their children with screenshots, video or HTML; defaults render a token wireframe.
- 4.0s; ports comparison-split but with real content slots.

## Use it for
- Before/after of a redesign, edit, colour grade or UI
- Showing improvement from a fix or an upgrade
- Photo/video retouch comparison in a tutorial
- Product comparison (old vs new version)

## Avoid when
- More than two states
- Content where the wipe direction must match something else (use comparison-split orientation)

## Pairs with
- SFX: smooth whoosh as the divider crosses, a soft click when it settles, subtle chime on the AFTER label.
- Looks: comparison-split, iris-reveal, focus-rack
