---
slug: mk-progress-stat
name: Count-Up Stat Card
category: Blocks / -
kind: block
install: npx hyperframes add mk-progress-stat
duration_s: 7.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [clean, minimal, confident, informational]
energy: low
pace: medium
tags: [stat, counter, progress-bar, kpi, numbers, apple-style, light, dark-scheme]
---
## Look
White frame with a big near-black numeral that counts up to '22', a 'Goals reached' label under it, a thin blue progress track filling to value/max and a small grey caption 'Great job, we are getting closer!'. The group sits in the upper right (x=1300, y=250) leaving the left free for footage. A dark scheme is available.

## How it's built
- DOM + GSAP (power2/power3 out): numeral count-up, track fill and fade-in captions, all deterministic from time.
- 7 s; an in-file CONFIG object holds scheme (light/dark), value=22, suffix, label='Goals reached', caption, max=30, trackWidth=480, x=1300, y=250, animationIn/Out; accent #0071e3.
- Not exposed as composition variables in the index, so edit CONFIG in the HTML.
- Text is relatively small on a 1080p frame; scale if needed.

## Use it for
- KPI or milestone callout in a company update or channel anniversary video
- Goal progress in a crowdfunding / fitness / habit video
- Subscriber or sales milestone shout-out
- Stat reveal after a voiceover claim in a SaaS explainer

## Avoid when
- Hype-heavy social stingers needing big animated numerals
- Busy footage backgrounds without a plate

## Pairs with
- SFX: soft ticking or counter-roll sound as the numeral counts, rising whoosh as the bar fills, small success chime on completion.
- Looks: mk-specs-list, mk-background, ai-answer-rank.
