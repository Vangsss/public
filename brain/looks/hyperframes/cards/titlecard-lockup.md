---
slug: titlecard-lockup
name: Titlecard Lockup
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add titlecard-lockup
duration_s: 4
aspect: fits host (component; preview shown 16:9)
tech: [gsap]
mood: [premium, calm, brand, minimal, editorial]
energy: low
pace: slow
tags: [title-card, lockup, wordmark, kicker, hairline-rule, label, brand-intro, breather, intro]
---
## Look
A pale blue-white card with a tiny grey kicker (MEET), a huge black grotesque wordmark (NORTH) that settles dead-centre from a faint grey, a hairline rule that draws left to right, and a small tracked label (SECURE AGENTS PLATFORM) below. It builds in sequence over ~1.8 s and then holds.

## How it's built
- DOM + GSAP, 4 s: ~1.8 s in-sequence (kicker, wordmark settle, rule, label), 0.5 s exit only if exit is fade/up.
- Variables: wordmark ('HYPERFRAMES'), label ('WRITE HTML. RENDER VIDEO.'), kicker ('INTRODUCING'), rule (show / hide), accent (green / blue / violet), exit (none / fade / up).
- Palette #f8fafc / #0b0c0e plus accents; the sheet shows a light theme.
- The wordmark is one centered line, avoid very long names.

## Use it for
- Brand or product intro ('MEET ...') in a launch video.
- Channel or series title card with a tagline.
- Section opener for a branded explainer.
- Sponsor or partner introduction slide.

## Avoid when
- Energetic social hooks.
- Logos that are images; swap in your own asset.

## Pairs with
- SFX: Soft rising swell into the wordmark; Tiny tick as the hairline finishes drawing; Gentle hit or chime when the label lands.
- Looks: logo-brand-close, titlecard-calm
