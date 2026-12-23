---
slug: mk-callout-highlight
name: Word-Sweep Highlight
category: Text & captions / Captions
kind: block
install: npx hyperframes add mk-callout-highlight
duration_s: 8.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [clean, editorial, minimal, apple-like]
energy: low
pace: medium
tags: [word-highlight, text-sweep, voiceover-sync, callout, sentence, karaoke, minimal, light]
---
## Look
On a white frame, a short left-aligned sentence ('Functionality was our goal from the very beginning') appears in pale grey, then words darken one by one to near-black as a highlight sweeps left to right, line by line. It ends with every word dark. Pure white background, grey to charcoal text, Apple-keynote feel.

## How it's built
- DOM + GSAP, 8 s at 1920x1080; one scalar value drives the whole word-by-word emphasis, so you can tween it to sync with a voiceover.
- No variables; edit the sentence and the scalar timing in the 7 KB source.
- Word spans are generated from the text; emphasised words fade between #bcbcc2 and #1d1d1f.
- No fonts or assets beyond system sans.

## Use it for
- Keynote-style statement slide read aloud with a voiceover.
- Mission or manifesto line in a brand video.
- Highlighting the sentence being spoken during a talk.
- Subtitle-style emphasis for a long quote.

## Avoid when
- Short punchy social hooks; the sweep is gentle.
- Dark-mode edits without recolouring.

## Pairs with
- SFX: soft tick per word emphasised, subtle whoosh at the start, gentle low pad under.
- Looks: caption-highlight, caption-weight-shift, caption-pill-karaoke
