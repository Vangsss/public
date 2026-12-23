---
slug: lt-bold-block
name: Lower Third — Bold Block
category: Text & captions / Lower Thirds
kind: block
install: npx hyperframes add lt-bold-block
duration_s: 4.8
aspect: 16:9 1920x1080 transparent overlay
tech: [gsap]
mood: [punchy, podcast, bold, youtube, high-contrast]
energy: high
pace: fast
tags: [lower-third, podcast, block, bold, yellow, name, wipe, archivo-black, overlay]
---
## Look
A solid near-black (#141518) block wipes in from the left, a heavy white Archivo Black uppercase name pops up inside it, and a yellow (#ffd23f) mono tag (HOST - NEUROSCIENTIST) pops below with a small overshoot. On the sheet the block, name and tag are fully formed by the second frame and hold unchanged; the exit is a block wipe off to the right.

## How it's built
- DOM + GSAP with clip-path: block inset(0 0% 0 0) over 0.5 s power4.out at 0.1 s; name y/opacity back.out(1.6) at 0.26 s; tag back.out(2) at 0.5 s.
- Exit at ~4.3 s: clip-path wipes to inset(0 0 0 100%) in 0.4 s; hidden at 4.75 s.
- Text is edited directly in the HTML (no declared variables); the 4.8 s clip is a transparent 1920x1080 overlay meant to sit on a track above footage, so the preview sheet shows it on white.
- Fonts Archivo Black + Space Mono; colours #141518 / #ffffff / #ffd23f hard-coded.
- Opaque block means it stays legible on any footage.

## Use it for
- Host and guest name tags on a podcast or interview video.
- Intro of each speaker in a panel discussion, recoloured per speaker.
- Reaction/commentary channel: label for the clip's source or channel name.
- Sponsor read tag ('Sponsored by ...') in the first seconds of a segment.

## Avoid when
- Elegant, quiet or luxury pieces; the yellow-on-black block is shouty.
- Many back-to-back tags: the wipe plus pop is busy if repeated every few seconds.

## Pairs with
- SFX: Short whoosh on the block wipe at 0.1 s; Pop/bloop on the yellow tag at ~0.5 s; Reverse swish on the exit wipe at ~4.3 s.
- Looks: lt-stack-bars, lt-color-block
