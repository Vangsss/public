---
slug: caption-texture
name: Texture
category: Text & captions / Captions
kind: component
install: npx hyperframes add caption-texture
duration_s: 8.0
aspect: 16:9 1920x1080
tech: [canvas, gsap]
mood: [gritty, cinematic, warm, fiery]
energy: high
pace: fast
tags: [captions, texture, lava, mask, anton, grunge, single-word, gritty]
---
## Look
Huge condensed Anton caps, one word at a time centred on black, filled with a flowing lava texture mask: warm cream and orange letterforms with dark veins and rough eroded edges, with glow and a trace of motion blur on entrance (VIDEO, FRAME., HTML in amber, AND, BECOMES). Black background, cream #ffd0a0 and orange #FFAA44 text.

## How it's built
- DOM + GSAP with canvas flag; 8 s at 1920x1080; font Anton.
- Variable: texture (default 'lava'; ships 6: lava, marble, metal, wood, concrete, rock).
- No other variables; Captions are driven by a WORDS array of {text, start, end} in seconds in the source (sample script ends around 8 s); replace it with your transcript timings.
- Texture is a flowing luminance mask over the text.

## Use it for
- Gritty trailer or sports/military/survival captions.
- Epic hook word-by-word over action footage.
- Documentary titles with a stone or metal feel.
- Texture-matched keywords (lava for 'hot', metal for 'tech').

## Avoid when
- Gentle, clean brand voices.
- Small sizes; the mask erodes the letters.

## Pairs with
- SFX: low rumble and impact hit per word, crackling fire or grit texture layer, whoosh on entrance.
- Looks: texture-mask-text, caption-kinetic-slam, caption-parallax-layers
