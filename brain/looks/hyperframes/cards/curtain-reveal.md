---
slug: curtain-reveal
name: Curtain Reveal
category: Motion & effects / Effects
kind: component
install: npx hyperframes add curtain-reveal
duration_s: 2.4
aspect: fits host
tech: [gsap, video]
mood: [theatrical, premium, dramatic, launch]
energy: medium
pace: medium
tags: [curtain, reveal, stage, spotlight, product-launch, announcement, velvet, transition]
---
## Look
Two pleated burgundy velvet curtains meet in the centre, filling the whole frame with vertical folds and soft highlights. They gather outward toward the sides like real fabric on tiebacks, revealing a charcoal stage with a warm spotlight bloom and the line 'NOW ANNOUNCING / Aurora 2' in big off-white type. At the end only thin bunched curtains remain at the left and right edges. Deep wine red, charcoal and cream.

## How it's built
- DOM + GSAP (video listed in tech because the stage slot can hold a muted video); curtain folds are built from repeated pleats whose widths narrow hardest at the outer edge, with hem sweeping up slightly.
- Stage is a SLOT: <template data-slot="curtain-reveal-stage"> at document level (img, muted video, or HTML).
- Variables: tone burgundy (and others), pelmet on|off (static top valance), spotlight on|off.
- 2.4s default; the runtime wipes host clip children on mount so the slot must live in the host page.

## Use it for
- Product or channel launch reveal ('Now announcing...')
- Opening of a stage/event/awards-show style video
- Reveal of a final result after a long build-up
- Premiere or trailer intro titles

## Avoid when
- Minimal/techy brands - it is a theatrical skeuomorphic look
- Very short bumpers; the fabric needs ~2s to feel right

## Pairs with
- SFX: fabric whoosh/swish as curtains part, curtain-rail rattle, audience gasp or applause swell, warm orchestral hit or sting as the title lands, soft spotlight 'thunk'.
- Looks: iris-reveal, push-in, shutter-slam
