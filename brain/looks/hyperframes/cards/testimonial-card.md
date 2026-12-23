---
slug: testimonial-card
name: Testimonial Card
category: Motion & effects / Effects
kind: component
install: npx hyperframes add testimonial-card
duration_s: 4
aspect: fits host
tech: [gsap]
mood: [trustworthy, calm, clean]
energy: low
pace: medium
tags: [testimonial, quote, review, stars, avatar, social-proof, card, gsap]
---
## Look
A dark navy card on near-black shows five small white stars with "4.8 / 5", then a two-line white quote; the avatar disc "MC", author name and handle settle in beneath. It reveals at reading pace and then holds still. Quiet, compact type with plenty of dark space around.

## How it's built
- DOM + GSAP, 4 s: stars and quote fade up first, avatar/name/handle follow.
- Variables: `quote` ("This changed how we ship."), `author` ("Ken Tanaka"), `handle` ("@ken"), `rating` (5).
- Avatar is initials by default; no external assets, system font.
- Pace is timed for reading, so long quotes need a longer clip.

## Use it for
- Customer quote beat in a product ad or case-study video.
- Review callout in a "I tried it for 30 days" YouTube video.
- Sponsor-section social proof before the CTA.
- Course promo with student feedback.

## Avoid when
- Long multi-sentence testimonials; text is small on 16:9.

## Pairs with
- SFX: Light pop on card arrival, tiny sparkle per star, soft click on avatar settle.
- Looks: testimonial-proof-card, social-proof-card
