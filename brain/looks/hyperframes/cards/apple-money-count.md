---
slug: apple-money-count
name: Apple Money Count
category: Showcases / -
kind: block
install: npx hyperframes add apple-money-count
duration_s: 5.0
aspect: 16:9 1920x1080
tech: [audio, gsap]
mood: [bold, celebratory, clean, punchy]
energy: high
pace: fast
tags: [counter, money, finance, number-count, confetti, celebration, revenue, milestone]
---
## Look
Plain near-white background with a massive black heavy-grotesque dollar number counting up quickly ($1,187, $3,824, ... $9,098). At $10,000 the number flips bright green, the whole frame flashes mint, and a burst of 3D green banknotes and gold coins explodes across the screen before fading. Bold black-to-green on white with confetti-like money.

## How it's built
- DOM + GSAP with an embedded audio track (assets/sfx-production.wav) already timed to the count and burst.
- No variables; edit target amount and styling in the HTML; 5 s at 1920x1080.
- Count-up reaches the end around 3.16 s, then a back.out scale pop (1.06 to 1) and green flash (opacity 0.34 down to 0 by ~4 s).
- Money icons are pre-baked art; one supporting audio file.

## Use it for
- Revenue or subscriber milestone celebration in a creator or business video.
- Crypto/finance/side-hustle video showing earnings reveal.
- Giveaway or prize amount reveal.
- Sponsorship pitch slide: 'this saved us $10,000'.

## Avoid when
- Serious, regulated-finance contexts where confetti cash feels cheesy.
- Needing a number other than $10,000 without editing the source.

## Pairs with
- SFX: ticking counter rolls or rising riser during count, cash-register 'cha-ching' and coin shower at the hit, bass thump with the green flash.
- Looks: vfx-shatter, editorial-flash-overlay, nyc-paris-flight
