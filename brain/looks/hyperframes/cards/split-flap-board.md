---
slug: split-flap-board
name: Split-Flap Board
category: Text & captions / Typography & Text
kind: block
install: npx hyperframes add split-flap-board
duration_s: 3.5
aspect: 16:9 1920x1080
tech: [gsap]
mood: [retro, mechanical, travel, tactile, dark]
energy: medium
pace: medium
tags: [split-flap, solari, departure-board, airport, flip, mechanical, text, retro, board]
---
## Look
A dark, softly vignetted frame with a row of 12 black flip tiles with white mono caps; each tile flickers through intermediate letters (C B R..., I A H..., N O N...) and lands one by one until 'NOW BOARDING' is displayed, like an airport board. The hold shows crisp letters with a centre hinge line on each tile.

## How it's built
- DOM + GSAP, 3.5 s, 1920x1080 block; every cell walks its drum through the intervening characters of a fixed alphabet until it reaches the target.
- Variables: boardText ('NOW BOARDING', max 24), flapAlphabet (drum order), flipDuration 0.09 s, cellStagger 0.05 s, cellCount 12.
- Palette #0a0a0c / #23242a / #121317 / #0c0c0e / #26272c.
- Gotcha: text longer than cellCount is truncated; the alphabet must contain every character you use.

## Use it for
- Travel video: destination or city reveal ('NEXT STOP: TOKYO').
- Countdown or schedule reveal in an event promo.
- Retro title for a trip-vlog chapter.
- Stat or result display in a quiz/game format.

## Avoid when
- Modern minimal brands.
- Fast hooks; the full resolve takes about 2 s.

## Pairs with
- SFX: Authentic split-flap clatter during the cascade; Final click-clack lock; Soft station ambience or announcement chime.
- Looks: ticker-takeover, scramble-reveal
