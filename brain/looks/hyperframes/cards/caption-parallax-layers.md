---
slug: caption-parallax-layers
name: Parallax Layers
category: Text & captions / Captions
kind: component
install: npx hyperframes add caption-parallax-layers
duration_s: 8.0
aspect: 16:9 1920x1080
tech: [canvas, gsap]
mood: [cinematic, dramatic, editorial, netflix-like]
energy: high
pace: medium
tags: [captions, serif, red, huge-words, parallax, behind-subject, instrument-serif, depth]
---
## Look
Small white condensed serif captions sit low on black, but key words (single, HTML, professional, code) blow up to full-frame size in deep Netflix-red Instrument Serif, partly cropped at the frame edges with vertical stretch. The big red word sits behind where a subject cutout would be, giving depth. Black, off-white, red #e50914.

## How it's built
- DOM + GSAP with canvas flag; 8 s at 1920x1080; font Instrument Serif.
- No variables; Captions are driven by a WORDS array of {text, start, end} in seconds in the source (sample script ends around 8 s); replace it with your transcript timings.
- Layered 3D text: large red layer behind, small white caption in front; vertical stretch on entrance.
- Best with a background-removed subject placed between the layers (supply from your edit).

## Use it for
- Trailer or film-title style captions on a keyword.
- Documentary or fashion editorial videos with a person in front of the text.
- Hooks with a single giant word behind the speaker.
- Streaming-style channel intros.

## Avoid when
- No subject cutout available, the depth trick is lost.
- Fast subtitles; huge words eat the frame.

## Pairs with
- SFX: deep cinematic boom/hit as each red word lands, airy whoosh as it stretches, low rumble underneath.
- Looks: caption-kinetic-slam, caption-camera-follow, freeze-frame-dressing
