---
slug: per-word-rise
name: Per Word Rise
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add per-word-rise
duration_s: 3.5
aspect: fits host (component; preview shown 16:9)
tech: [gsap]
mood: [polished, techy, modern, dark, smooth]
energy: medium
pace: medium
tags: [per-word, per-character, rise, blur, cascade, text, reveal, headline, stagger]
---
## Look
Violet tracked-out caps ('EVERY FRAME MATTERS') on a dark card with a soft glow; words (or characters) rise in a blur-to-sharp cascade, the last words still blurry in frame two, then everything settles and holds still until the cut.

## How it's built
- DOM + GSAP, 3.5 s.
- Variables: text ('WORDS IN MOTION'), split (word default / char), cues (optional timing), accent (green / blue / violet), exit (none / fade / up).
- Palette #f8fafc / #0b0c0e / #71f5a7 / #61a8ff / #c5a3ff.
- cues lets you land each word on a beat or on the spoken word.

## Use it for
- Slogan or hook in a tech promo.
- Word-synced captions in a short (use cues to match speech).
- Product feature headline in an explainer.
- Title reveal on a dark card between chapters.

## Avoid when
- Light, airy brands (this is dark by default).
- Very long lines.

## Pairs with
- SFX: Soft whoosh and a gentle rising stagger; Subtle tick per word if cued to speech; Low thud on the final word.
- Looks: per-word-crossfade, bottom-up-letters
