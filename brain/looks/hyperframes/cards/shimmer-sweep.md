---
slug: shimmer-sweep
name: Shimmer Sweep
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add shimmer-sweep
duration_s: n/a
aspect: fits host (component; preview shown 16:9)
tech: []
mood: [premium, ai, sleek, dark, subtle]
energy: low
pace: medium
tags: [shimmer, sweep, gradient-mask, ai, text, accent, premium, reveal, cta]
---
## Look
On a near-black field: 'AI-Powered' in bold white, 'Video generation, reimagined' in grey, and a small dim pill CTA ('Try it free'). A light pass sweeps across the text via a CSS gradient mask; the first frame shows the headline dimmer grey as the highlight band crosses, then it settles to bright white and the subtext and CTA appear.

## How it's built
- DOM + GSAP-driven CSS gradient mask; place the snippet after elements with class shimmer-sweep-target.
- CSS custom properties: --shimmer-color (rgba(255,255,255,0.6)), --shimmer-width (20%), --shimmer-angle (120deg).
- Uses mix-blend-mode: overlay for the highlight; timeline duration/ease editable in the script.
- No declared variables in the registry; edit CSS variables directly.

## Use it for
- Emphasise 'AI' or product keywords in a tech promo.
- Premium reveal of a headline or logo on a dark scene.
- Highlight a CTA button before the end screen.
- Add polish to static title cards.

## Avoid when
- Light backgrounds, where the highlight vanishes.
- Playful or hand-made looks.

## Pairs with
- SFX: Glassy shimmer or soft chime sweep; Soft rising swoosh; Subtle UI blip on the CTA.
- Looks: text-shimmer, scan-band
