---
slug: store-badge-lockup
name: Store Badge Lockup
category: Motion & effects / Effects
kind: component
install: npx hyperframes add store-badge-lockup
duration_s: 4
aspect: fits host
tech: [gsap]
mood: [polished, calm, product]
energy: low
pace: slow
tags: [app-store, google-play, cta, end-card, mobile, download, lockup, gsap]
---
## Look
On a deep navy panel with a faint glow, a bold white "Get the app" headline settles in, then App Store and Google Play pill badges fade in one after the other side by side. Everything locks and holds dead still for the rest of the clip. Palette is dark navy, slate, white with tiny lavender icon chips.

## How it's built
- DOM + GSAP, 4 s timeline: headline settle, badges fade/rise in sequence, long hold.
- Variables: `headline` ("Get the app"), `showApple` (yes), `showGoogle` (yes).
- Badges are token-styled lookalikes, not official artwork; swap in official badges for real releases.
- No external assets or fonts.

## Use it for
- End card of a mobile app promo or app-review video.
- Final 3 seconds of a YouTube app-demo with "download" call to action.
- Vertical Reel/Short closing beat for an app launch.
- Sponsor read outro where the sponsor is an app.

## Avoid when
- Anything that is not a mobile app; the badges will confuse the message.
- Final deliverables without replacing the placeholder badges with official ones.

## Pairs with
- SFX: Soft UI pop on each badge landing (0.8 s and 1.1 s); Subtle rising shimmer under the headline.
- Looks: cta-lockup, social-proof-card
