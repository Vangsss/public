---
slug: pull-back-reveal
name: Pull Back Reveal
category: Motion & effects / Camera
kind: component
install: npx hyperframes add pull-back-reveal
duration_s: 4.5
aspect: fits host
tech: [gsap]
mood: [dramatic, premium, dark, confident]
energy: medium
pace: medium
tags: [pull-back, reveal, stat, headline, camera, context, growth, cinematic]
---
## Look
The scene opens tight on a glassy dark card holding a big '+428%' chip (default '+312%') on a slate panel. After a hold it whips out in one decelerating pull-back to reveal the white headline 'Momentum scales' (default 'Growth compounds') and two small stat cards (Retention 94%, Teams 48) that give the number context, then drifts and settles with a restrained shadow breath. Near-black with navy panels and white type.

## How it's built
- DOM + GSAP; one scene scaled/translated so the chip stays the same DOM element throughout.
- Variables: detail_text '+312%', headline 'Growth compounds', accent green|blue|violet.
- Envelope: IN 2.4s (tight hold, whip-out, drift settle), elastic HOLD, no OUT; 4.5s default.
- Never uses timeScale; compresses if too short.

## Use it for
- Big-number reveal in a keynote-style video ('+428%' then the story behind it)
- Startup traction update or investor video
- Result reveal at the end of a case study
- Hook: show the stat first, explain afterwards

## Avoid when
- Quick hooks under ~2s - the tight hold needs time
- When the stat is not impressive on its own

## Pairs with
- SFX: short anticipatory riser during the hold, whoosh/air-pull on the pull-back, low boom or thud as the full scene lands, subtle shimmer on the settle.
- Looks: push-in, chart-story, decline-chart
