---
slug: hw-title
name: Handwritten Title
category: Text & captions / Typography & Text
kind: block
install: npx hyperframes add hw-title
duration_s: 6
aspect: 16:9 1920x1080
tech: [gsap]
mood: [handwritten, warm, personal, hand-drawn, friendly]
energy: low
pace: medium
tags: [handwriting, title, highlight, squiggle, underline, caveat, word-by-word, boil, script]
---
## Look
Dark charcoal field with Caveat handwriting 'shine like the star you are': it starts dim grey, each word lights to white in turn, and a hand-drawn orange (#ffb020) squiggle underline then draws beneath the whole line. The text and underline carry a slight 'boil' jitter, like hand-drawn animation.

## How it's built
- DOM + GSAP, 6 s block; scalar-driven word-by-word highlight sweep (one number drives the highlight), seeded squiggle underline sized to the text.
- Seeded randomness gives a stable boil, so renders are repeatable.
- Font Caveat; colours #f4f2ec / #26241f / #ffb020 used in the registry colours.
- No declared variables; edit the line text directly.

## Use it for
- Motivational or quote card in a vlog or inspirational short.
- Karaoke-style lyric highlight where words light up on the beat.
- Handwritten title for a craft, journaling or kids' video.
- Emphasis line in an explainer that needs a human, not corporate, feel.

## Avoid when
- Technical or finance content where the handwriting undermines credibility.
- Long text; one line only.

## Pairs with
- SFX: Pencil/marker scribble as the underline draws; Soft tick or sparkle per word highlight; Warm ambient bed.
- Looks: hw-write-title, marker-highlight
