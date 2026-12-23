---
slug: beat-freeze-cut
name: Beat Freeze Cut
category: Transitions / CSS Transitions
kind: block
install: npx hyperframes add beat-freeze-cut
duration_s: 6
aspect: 16:9 1920x1080
tech: [gsap]
mood: [punchy, music-led, sleek, dark, promo]
energy: high
pace: fast
tags: [speed-ramp, freeze-frame, hard-cut, beat, music-promo, montage, drop, teaser, transition]
---
## Look
Dark teal-black stage with an emerald (#00e5c7) accent: an 'ON THE BEAT' card with a waveform and bar-graph visual ramps up speed and scales, then on the drop freezes with a bright green frame and the word 'DROP' stamped over it (FREEZE tag in the corner). It hard-cuts to a 'HARD CUT' info scene with a spec list (RAMP 1.35 to 2.2, FREEZE 0.8 s, CUT 3.00).

## How it's built
- DOM + GSAP, 6 s, 1920x1080 block: speed ramp, freeze-frame hit and a hard cut driven by a CONFIG object (beat1 = 0.7 s, beat2 = 2.2 s, labels, intensity).
- Per its own notes, numeric/string params are NOT declared registry variables; edit the CONFIG in the HTML.
- Uses filter blur/brightness, backdrop-filter and mix-blend-mode screen on the stage, so render in Chrome.
- Font Inter; palette #0b0d10 / #00e5c7 / #04120f.
- The visuals are a demo; the transferable part is the beat timing structure.

## Use it for
- Music-led promo or montage where a beat drop triggers a freeze then hard cut.
- Trailer for a product or event with a speed-ramp and hit.
- Reel or highlight edit: model for ramp up, freeze hold, cut on the beat.
- Intro of a music or tech channel locked to the track.

## Avoid when
- Dialogue-driven or calm edits.
- Footage-based edits where you need the host's own video; the demo content is not swappable video.

## Pairs with
- SFX: Riser into the freeze at ~0.7 s; Big impact boom with a brief silence/reverse-reverb tail at the freeze; Cut hit/stinger exactly at beat2 (~2.2 s).
- Looks: flash-through-white, whip-pan
