---
slug: wordmark-tiles
name: Wordmark Tiles
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add wordmark-tiles
duration_s: 6.5
aspect: fits host (component; preview shown 16:9)
tech: [audio, gsap]
mood: [techy, digital, colourful, bold, pixel]
energy: medium
pace: medium
tags: [wordmark, tiles, noise, pixel, logo-reveal, wave, glyph, launch, canvas]
---
## Look
On a dark card, a wordmark ('ORBIT') begins as a band of green and blue colour-noise pixel tiles and resolves into correctly cropped letter tiles through a spatial wave; the final word is bold white caps on a dark slate bar. The sheet shows pixels covering most of the band in frame one, partly resolved in frame two, then crisp text.

## How it's built
- DOM + GSAP, 6.5 s; wordmark resolves from deterministic colour noise into glyph-cropped tiles via a spatially modulated wave (tiles ranked by position).
- Variables: text ('LAUNCH', max 12), columns (12), waveStagger (40).
- Registry tech lists 'audio' too, but the wave is timeline-driven (waveStagger), not audio-reactive.
- Short names only.

## Use it for
- Product or brand name reveal in a tech launch video.
- Pixelated logo ident at the start or end of a video.
- Title hit for a gaming or crypto-style channel.
- Reveal of a team or project name.

## Avoid when
- Long names; more than 12 characters will not fit.
- Warm organic brands.

## Pairs with
- SFX: Digital static or bit-crush texture while tiles resolve; Rising tonal sweep through the wave; Impact hit when the word locks.
- Looks: particle-text-dissolve, scan-band
