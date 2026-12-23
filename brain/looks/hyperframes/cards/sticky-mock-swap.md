---
slug: sticky-mock-swap
name: Sticky Mock Swap
category: Product Demo / -
kind: component
install: npx hyperframes add sticky-mock-swap
duration_s: 6.0
aspect: fits host
tech: [gsap]
mood: [clean, premium, techy, calm]
energy: low
pace: medium
tags: [product-mock, features, captions, cross-fade, saas, pinned, callouts, accent]
---
## Look
A dark teal-black frame with a small window mock on the left (sidebar, header bar, tiles with green underlines) that stays pinned while its layout cross-fades between states. On the right a green-barred caption rises in white (Draft instantly, Review together, Publish safely, Measure impact), holds, then dims and exits before the next. Dark charcoal-teal with one green accent.

## How it's built
- DOM + GSAP; product mock stays fixed, states cross-fade with accent tint; captions rise, hold, exit in sequence.
- Variables: captions (comma-separated list), accent (violet default, green in preview).
- Default 6 s; no assets or fonts.
- Swap mock states for real screenshots if available.

## Use it for
- Feature-by-feature walkthrough of a SaaS product with voiceover.
- Feature recap near the end of a landing-page video.
- Explainer for a workflow with 3 to 4 steps.
- Template for app-store style promo captions.

## Avoid when
- Mock occupies only the left third, so it feels empty in vertical formats.
- You want to show real, high-detail UI.

## Pairs with
- SFX: soft whoosh as each caption rises, tiny click/pop at each state swap, light tick on caption exit.
- Looks: screen-flow-carousel, state-chip-rail, app-showcase
