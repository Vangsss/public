---
slug: vfx-text-cursor
name: VFX Text Cursor
category: Surfaces / HTML-in-Canvas
kind: block
install: npx hyperframes add vfx-text-cursor
duration_s: 8.0
aspect: 16:9 1920x1080
tech: [canvas, gsap, webgl]
mood: [dramatic, cinematic, bold, vibrant]
energy: high
pace: medium
tags: [text-reveal, cursor, chromatic, light-rays, logo-sting, shader, title, black-stage]
---
## Look
On a black stage a white 'HeyGen HyperFrames' logo gets a burst of cyan, magenta and blue light rays and spectral edge fringing streaking horizontally behind it, like a cursor of light sweeping the frame. It then cuts to a huge blurry yellow 'HT|' typed with a bold caret, resolving to 'HTML in canvas' with the letters in yellow-green highlight, and finally 'Now available in HyperFrames' in soft white inside a dark rounded card. Black, white, neon cyan/magenta, one acid-yellow accent.

## How it's built
- WebGL canvas shader post-processing (chromatic shadow rays, directional lighting) on top of DOM text; font Big Shoulders Display; 8 s at 1920x1080.
- No variables; edit the three text beats, colours (#06E3FA, #4FDB5E, #f6ff7a) and cursor path in the 37 KB source.
- Text is typed character by character with a glowing caret.
- Needs WebGL at render time.

## Use it for
- Product-announcement sting: logo hit then a typed headline.
- Feature teaser ('Now available in...') for a software update.
- Cinematic title beat for a tech channel.
- Typewriter-style key-message reveal with light flair.

## Avoid when
- Low-key, calm brands.
- Long body copy; it is a headline effect.

## Pairs with
- SFX: logo whoosh and bright riser into the flare, bass impact on the light burst, key clicks as letters type, soft glassy sparkle on the final card.
- Looks: vfx-magnetic, vfx-anamorphic-flare, caption-neon-glow
