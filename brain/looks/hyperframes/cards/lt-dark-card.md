---
slug: lt-dark-card
name: Lower Third — Dark Card
category: Text & captions / Lower Thirds
kind: block
install: npx hyperframes add lt-dark-card
duration_s: 4.8
aspect: 16:9 1920x1080 transparent overlay
tech: [gsap]
mood: [polished, calm, corporate, dark, premium]
energy: low
pace: medium
tags: [lower-third, dark-card, charcoal, gold-accent, interview, montserrat, slide-up, corporate, overlay]
---
## Look
A small charcoal (#16181d) rounded card with a soft drop shadow carries a white Montserrat name, a thin gold (#f5b942) underline that draws across, and a grey role line. The card slides up and fades in; the sheet shows it greyish and half-transparent on the first frame, then a crisp static card, with a short downward slide on exit.

## How it's built
- DOM + GSAP: card y-to-0 and fade 0.5 s power3.out at 0.1 s; name at 0.26 s; underline scaleX at 0.42 s (power4.out); role fades at 0.56 s.
- Exit ~4.3 s: card y +24 px and fade 0.35 s; hidden at 4.75 s.
- Text is edited directly in the HTML (no declared variables); the 4.8 s clip is a transparent 1920x1080 overlay meant to sit on a track above footage, so the preview sheet shows it on white.
- Font Montserrat; colours #16181d / #ffffff / #f5b942 / #aeb6c2 hard-coded.
- Made for bright footage per the registry description; on dark footage it needs a lighter border.

## Use it for
- Expert or guest name on bright outdoor or studio interview shots.
- Presenter tag in a product demo with a white background.
- Credits for people who appear briefly in a documentary.
- Corporate or finance explainer where a trustworthy tone is needed.

## Avoid when
- Very dark footage where the card sinks into the shot.
- Playful, meme or hype edits.

## Pairs with
- SFX: Soft glide whoosh as the card slides up at 0.1 s; Delicate shimmer/tick as the gold underline draws at ~0.5 s; Barely audible swish on exit.
- Looks: lt-clean-bar, lt-soft-pill
