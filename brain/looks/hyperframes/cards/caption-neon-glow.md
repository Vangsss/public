---
slug: caption-neon-glow
name: Neon Glow
category: Text & captions / Captions
kind: component
install: npx hyperframes add caption-neon-glow
duration_s: 8.0
aspect: 16:9 1920x1080
tech: [canvas, gsap]
mood: [neon, nocturnal, sleek, stylish]
energy: medium
pace: medium
tags: [captions, neon, cyan, magenta, glow, outfit, night, karaoke-dim]
---
## Look
Dim dark-teal Outfit caps along the bottom on black, with the currently spoken word lit up as bright cyan neon with a soft halo, and key words (HTML) switching to hot magenta-pink. Previous and upcoming words stay very dim, so it reads like a neon sign lighting word by word. Black, cyan #00FFF0, magenta #FF0099.

## How it's built
- DOM + GSAP with canvas flag; 8 s at 1920x1080; font Outfit.
- No variables; Captions are driven by a WORDS array of {text, start, end} in seconds in the source (sample script ends around 8 s); replace it with your transcript timings.
- Active word gets bright colour plus glow; non-active are low-opacity teal.
- Keyword accent colours are in the source; easy to change.

## Use it for
- Night-life, music or tech captions with a neon look.
- Lyric videos in cyan and magenta.
- Gaming/cyberpunk channel branding.
- Podcast clips with stylish subtitles.

## Avoid when
- Daylight, family or corporate content.
- Very long sentences; dim words get unreadable.

## Pairs with
- SFX: neon tube buzz and flicker-on tick for each lit word, soft synth pulse.
- Looks: caption-neon-accent, caption-glitch-rgb, caption-gradient-fill
