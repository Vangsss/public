---
slug: wireframe-portal-title
name: Wireframe Portal Title
category: 3D / 3D motion
kind: block
install: npx hyperframes add wireframe-portal-title
duration_s: 8.0
aspect: 16:9 1920x1080
tech: [canvas, gsap, three, webgl]
mood: [edgy, glitchy, cinematic, techy]
energy: high
pace: fast
tags: [title, glitch, wireframe, portal, outline, reveal, yellow, three-js]
---
## Look
Starts on a light grey card with bold black 'BREAKTHROUGH' and a small 'HYPERFRAMES PRESENTS' kicker, then cuts into a dark wireframe tunnel: scratchy grid lines, outline-only letters with RGB split, yellow triangles drifting, grey blurred shards in the corners. The title letters swap into 'LETS DO THIS SIR!' in outline type, the grid dissolves and the frame fades to grey dust with a yellow shard.

## How it's built
- three.js WebGL on canvas with a GSAP timeline (power3.out / power2.in eases, sine.inOut loops) and shader-based glitch, depth fog and scan lines.
- Variables: title='BREAKTHROUGH', replacementPhrase='Lets do this sir!', phraseDuration=1.85, phraseEasing=8, settleGlitch=0.2, depthFog=true, subtitle, accent=#F5C518.
- Font Geist; 8 s total. Letters swapping is a morph between two strings, so phrase length matters.
- 66 KB source; test in render env.

## Use it for
- Trailer-style title for gaming, hacker or tech-news videos
- Cold open where a calm title card breaks into glitchy chaos
- Hook slate for a 'breakthrough' product or announcement video
- Text swap gag: serious headline replaced by a meme phrase

## Avoid when
- Calm corporate or educational videos
- Long phrases; outline type gets illegible

## Pairs with
- SFX: digital glitch bursts and static at the cut into the tunnel (~1 s), bass hit/impact, tape-stop or rewind on the letter swap (~3.5 s), whooshes on shard moves, fading riser out.
- Looks: precedes code-shader-dissolve or hologram-style loops; follows nothing quiet, best as a cold open.
