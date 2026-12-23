---
slug: caption-blend-difference
name: Blend Difference
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add caption-blend-difference
duration_s: 30
aspect: fits host (needs a background video track)
tech: [video]
mood: [graphic, bold, contrast, modern, experimental]
energy: medium
pace: medium
tags: [captions, blend-mode, difference, auto-invert, subtitle, text-over-video, contrast, readability, video]
---
## Look
Large bold sans caps ('READS ON ANY COLOR') sit over a background of hard colour bands (cream, navy, red, black). Because the text uses mix-blend-mode: difference, each letter flips per pixel against whatever is behind it: dark on cream, tan on navy, teal on red, white on black. The text holds in place while the colour bands slide behind it, so the colour change travels through the letters.

## How it's built
- DOM + CSS blend, no JS animation: root needs isolation: isolate and a background <video> clip underneath (30 s example, data-duration 30).
- Text clips use mix-blend-mode: var(--blend-mode, difference); exclusion and screen variants are defined in the CSS.
- Registry tech list is ['video']; you supply video.mp4 and set text clip start/duration.
- Behaviour depends on the video behind; colours are not controllable per word.
- Gotcha: difference on mid-grey backgrounds produces mid-grey text, which can lose contrast.

## Use it for
- Captions/subtitles that must stay readable over footage that changes brightness (travel vlogs, street footage).
- Bold statement text over a looping colour-block background in a social ad.
- Lyric or quote video over moving gradients or B-roll.
- Title over a scene that crosses from light to dark, where one fixed text colour would fail.

## Avoid when
- When brand colour consistency matters; difference blending produces unpredictable hues.
- Over low-contrast mid-grey footage.

## Pairs with
- SFX: Soft swish as colour bands pass behind; Light UI tick on each caption change; Low pulse under longer holds.
- Looks: per-word-rise, shimmer-sweep
