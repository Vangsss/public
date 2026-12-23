---
slug: staggered-fade-up
name: Staggered Fade Up
category: Motion & effects / Motion Primitives
kind: component
install: npx hyperframes add staggered-fade-up
duration_s: n/a
aspect: fits host
tech: []
mood: [clean, editorial, calm]
energy: low
pace: medium
tags: [text-reveal, fade-up, words, stagger, headline, title, minimal, kinetic-type]
---
## Look
On an off-white page with a tiny tracked caption, the heavy black headline "Staggered fade up" assembles word by word, each word rising and fading in with a short delay. It stops and holds.

## How it's built
- DOM text split into words; GSAP fade plus translate with configurable delay.
- Variables: `direction` (up), `distance` (standard), `tone` (ink), `words`.
- No assets.
- No fixed duration.

## Use it for
- Headline opener for a tutorial or explainer.
- Pull quote reveal in a branded video.
- Section title card between chapters.
- Subtitle statement lines on b-roll.

## Avoid when
- Fast hype edits; the default feels polite.

## Pairs with
- SFX: Quiet soft whooshes per word, very light.
- Looks: blur-in, text-stagger
