---
slug: cta-lockup
name: CTA Lockup
category: Motion Scenes / -
kind: component
install: npx hyperframes add cta-lockup
duration_s: 4
aspect: fits host
tech: [gsap]
mood: [clear, product, confident]
energy: low
pace: medium
tags: [cta, lockup, closing, button, microcopy, end-card, outro, product]
---
## Look
On a near-black card "Build your next video" in bold white settles, a violet pill button "Try it now" pops with glow, then small grey microcopy "No credit card required" fades in beneath. The finished lockup holds still.

## How it's built
- GSAP sequence: headline reveal, capsule pop, microcopy settle, long hold.
- Variables: `action_line` ("Start building today"), `button_label` ("Get HyperFrames"), `microcopy`, `accent` (green).
- No assets; system sans.
- 4 s.

## Use it for
- Final frame of a SaaS demo or ad.
- Sponsor segment outro with link-in-description prompt.
- YouTube end-screen background.
- Course or newsletter sign-up close.

## Avoid when
- Story-driven ends needing emotion.

## Pairs with
- SFX: Pop on the button, soft shimmer, quiet whoosh for headline.
- Looks: cta-close, store-badge-lockup
