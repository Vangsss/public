---
slug: headline-slam
name: Headline Slam
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add headline-slam
duration_s: 3.5
aspect: fits host (component; preview shown 16:9)
tech: [gsap]
mood: [bold, punchy, techy, modern, energetic]
energy: high
pace: fast
tags: [headline, slam, impact, scale-in, shake, accent-word, exit-whip, title, hook]
---
## Look
Big off-white headline ('Make the moment count') on a dark card with one violet accent word; the whole line scales down into frame, lands with a 3-frame shake, holds with a slight drift, and whips upward on exit. In the contact sheet the text sits small and static across all frames, so the slam and exit happen between samples.

## How it's built
- DOM + GSAP, 3.5 s; deterministic shake frames.
- Variables: text (default 'Ship it today'), accent_word_index (1), accent (green / blue / violet), shadow (true).
- Accent palette #71f5a7 / #61a8ff / #b895ff; base #f8fafc.
- Timing: ~0.72 s slam (lands at ~0.58 s), subtle drift on hold, 0.46 s upward whip exit at the end of the clip, so cut right after it.
- Note: sheet default text differs from the default variable value.

## Use it for
- Statement or claim in the hook of a video, with the key word highlighted.
- Product tagline reveal in a short ad.
- Chapter headline in a hype or reaction edit.
- Closing CTA line ('Subscribe now') with an accent word.

## Avoid when
- Slow reflective pieces.
- Anything over ~6 words; accent word gets lost.

## Pairs with
- SFX: Big whoosh as the line scales in; Impact hit on the slam at ~0.58 s; Upward whip-swish on exit.
- Looks: char-slam-explode, per-word-rise
