---
slug: blur-out-up
name: Blur Out Up
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add blur-out-up
duration_s: n/a
aspect: fits host (component; preview shown 16:9)
tech: []
mood: [airy, clean, minimal, calm, editorial]
energy: low
pace: slow
tags: [text-exit, blur, word-by-word, fade-out, editorial, light, headline, depart, keynote]
---
## Look
Heavy black Inter-style caps on a near-white (#f7f7f7) field: the words arrive clean and crisp, hold, then drift upward while an increasing blur dissolves them. The sheet shows an empty first frame, then 'BLUR OUT UP' sharp and still for the rest of the sampled frames, so the exit is a late, short move.

## How it's built
- Pure DOM + CSS-variable-driven timeline, no external library listed in tech; words are separate spans.
- Enum variables: direction (up default; down/left/right), distance (close/standard/far), blur (soft/standard/heavy), tone (ink/paper/accent).
- Colours #18181b ink, #fafafa paper, #34d399 accent ride --brand CSS variables.
- No duration declared in the index; it inherits the clip duration you give it on the timeline.
- Designed as the exit half; pair it with an entrance for the same words.

## Use it for
- Exit for a sentence in a lyric or quote video, floating away on the beat change.
- Clean title that leaves upward before a cut to B-roll.
- Caption-style subtitle line that clears in a podcast clip.
- Closing line of a short-form video that dissolves into the outro card.

## Avoid when
- Cases needing a hard, punchy exit.
- Text you need readable for more than the hold; the exit begins late and is fast.

## Pairs with
- SFX: Airy whoosh up or a soft breath on the exit; Shimmer or reverse swell as the blur grows; Silence/room tone on the hold.
- Looks: soft-blur-in, per-word-crossfade
