---
slug: social-proof-card
name: Social Proof Card
category: Motion Scenes / -
kind: component
install: npx hyperframes add social-proof-card
duration_s: 4
aspect: fits host
tech: [gsap]
mood: [warm, trustworthy, app-store]
energy: low
pace: slow
tags: [social-proof, app-store, stars, rating, cta, phone, end-card, features]
---
## Look
A cream phone screen on a dark green stage builds a serif "HyperFrames" wordmark, five gold stars, a proof line ("12,000+ creators"), three green feature icons with captions, and a mint CTA capsule ("Start rendering free") in a quiet stagger, then holds. Mono caption sits beside the phone.

## How it's built
- GSAP stagger of mounted elements; measured from reference ad footage.
- Variables: `brand`, `proof`, `cta`, `f1`..`f3` (label|caption pairs).
- Composes star-rating-fill and cta-lockup style steps; icons are simple glyphs.
- 4 s.

## Use it for
- Closing screen of a mobile-app ad.
- Social proof plus feature recap before a CTA.
- Product Hunt launch teaser final card.
- Vertical Reel end-card.

## Avoid when
- Brands with no ratings or user numbers (do not fake claims).

## Pairs with
- SFX: Tiny sparkle per star, soft pops per icon, button pop.
- Looks: store-badge-lockup, testimonial-proof-card
