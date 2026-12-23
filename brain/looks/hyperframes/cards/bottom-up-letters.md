---
slug: bottom-up-letters
name: Bottom Up Letters
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add bottom-up-letters
duration_s: n/a
aspect: fits host (component; preview shown 16:9)
tech: []
mood: [playful, smooth, modern, bouncy, clean]
energy: medium
pace: medium
tags: [text-reveal, letters, per-letter, stagger, rise, headline, title, kinetic-type, bottom-up]
---
## Look
Warm off-white heavy sans text ('Build with motion') on a dark brown-black background; each letter rises from below with a fade, in left-to-right stagger. The sheet's second frame shows the last letters ('on') still half-risen and grey, then the full line sits still.

## How it's built
- DOM, letters split into spans with deterministic staggered timing (no randomness, so renders are repeatable).
- Variables: unit (letter default / word), direction (up / down), travel (close / standard / far).
- No fonts or colours declared by the component beyond host styles; it inherits type from the scene.
- Duration is taken from the host clip.

## Use it for
- Title line in a YouTube intro: 'Chapter 2: ...'.
- Lyric or quote reveal on a vertical short.
- Product name reveal at the start of a tech-explainer scene.
- Switch unit to 'word' for a slower, calmer subtitle-like reveal.

## Avoid when
- Long paragraphs (letter stagger becomes tedious).
- Moments needing a heavy impact; this is smooth, not punchy.

## Pairs with
- SFX: Soft rising whoosh across the stagger; Light key taps or tiny ticks per letter at fast stagger; Subtle pop on the last letter.
- Looks: per-word-rise, tracking-in
