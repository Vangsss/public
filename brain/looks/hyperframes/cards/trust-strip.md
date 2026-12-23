---
slug: trust-strip
name: Trust Strip
category: Motion Scenes / -
kind: component
install: npx hyperframes add trust-strip
duration_s: 3.5
aspect: fits host
tech: [gsap]
mood: [quiet, corporate, trustworthy]
energy: low
pace: slow
tags: [logos, trust, clients, wordmarks, social-proof, strip, partners, fade]
---
## Look
On a pale blue-white page, wide-tracked grey caps (NORTHWIND, ACME CORP, GLOBEX, INITECH, UMBRA) fade in one by one from left to right with opacity only, then hold dead still. Very quiet monochrome.

## How it's built
- GSAP opacity-only stagger; no movement.
- Variables: `marks` (comma list), `tone` (muted), `cues`, `accent`, `exit`.
- Text marks only; for real logos you need to add SVGs.
- 3.5 s.

## Use it for
- "Trusted by" strip in a B2B ad.
- Client roll in an agency showreel.
- Partner mentions at the end of a sponsor segment.
- Press / "As seen in" beat.

## Avoid when
- Anything needing real logos without swapping in the actual marks.

## Pairs with
- SFX: Very soft tick or air-puff per name, or silence.
- Looks: testimonial-proof-card, cta-close
