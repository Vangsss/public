---
slug: per-word-crossfade
name: Per-Word Crossfade
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add per-word-crossfade
duration_s: n/a
aspect: fits host (component; preview shown 16:9)
tech: []
mood: [calm, clean, keynote, minimal, soft]
energy: low
pace: slow
tags: [per-word, fade, crossfade, text, reveal, keynote, soft, headline, subtitle]
---
## Look
Black bold Inter text on very light grey ('Create once reuse everywhere'); each word fades and drifts a few pixels into place in a gentle stagger, with a tiny mono kicker label ('PER-WORD CROSSFADE') below. The sheet's first frame shows the previous example text at a large size, then the sentence at its normal size in later frames.

## How it's built
- DOM + CSS vars (--hf-word-y, --hf-word-scale) animated with GSAP fromTo; each word is a span, stagger picks up new words automatically.
- Variables: text, drift (close / standard / far), blur (soft / standard / heavy), tone (ink / paper / accent).
- Palette #18181b / #fafafa / #34d399.
- No hard duration: scales with the host clip.

## Use it for
- Opening sentence of a keynote-style or investor video.
- Subtitle-like statement under a product shot.
- Calm explainer paragraph, word by word following the narration.
- Soft caption for a lifestyle or wellness video.

## Avoid when
- High-energy hooks.
- Moments where you need a sharp, punchy reveal.

## Pairs with
- SFX: Airy pad or soft breath; Tiny glassy tick on each word at slow stagger; Soft room tone.
- Looks: per-word-rise, focus-blur-resolve
