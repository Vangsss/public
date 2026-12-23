---
slug: testimonial-proof-card
name: Testimonial Proof Card
category: Motion Scenes / -
kind: component
install: npx hyperframes add testimonial-proof-card
duration_s: 4.5
aspect: fits host
tech: [gsap]
mood: [refined, trustworthy, dark]
energy: low
pace: slow
tags: [testimonial, quote, social-proof, emphasis, avatar, company, review, underline]
---
## Look
A dark card on black shows a small violet quote mark and a white two-line quote ("The render pipeline paid for itself in one week") revealed line by line through a soft mask, then an initials avatar "AF", name, role, and a tracked "LUMENWORKS" mark; the key phrase "one week" gets an accent underline last.

## How it's built
- GSAP per-line soft mask reveal, avatar disc, mono name/role, optional company mark, emphasis underline.
- Variables: `quote`, `name`, `role`, `company`, `emphasis` (substring to underline).
- Avatar takes an image slot; initials by default.
- 4.5 s.

## Use it for
- B2B case-study quote with a highlighted result.
- Customer proof in a SaaS demo video.
- Pull quote from an interview.
- Quote slide in a sales deck video.

## Avoid when
- Playful or casual brand tones.

## Pairs with
- SFX: Soft airy pop, quiet pen-stroke for the underline.
- Looks: testimonial-card, trust-strip
