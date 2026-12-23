---
slug: waveform
name: Waveform
category: Blocks / -
kind: block
install: npx hyperframes add waveform
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [techy, energetic, music, clean]
energy: high
pace: fast
tags: [equalizer, bars, audio-visualizer, waveform, gradient, shader, music, webgpu]
---
## Look
A horizontal row of rounded vertical bars across the middle of black, blue on the left through violet to hot pink on the right, pulsing in a travelling pattern like an equalizer. It is time-driven and decorative, not tied to your actual audio.

## How it's built
- Single full-frame <canvas data-shader="Waveform"> from the Shaders library (shaders.com, MIT); no GSAP timeline (data-no-timeline), motion is computed from seek time by the shader.
- Requires WebGPU in the render/preview environment (data-requires-webgpu); installs compositions/lib/shaders.iife.js plus one HTML file.
- No editable variables exposed; to restyle, edit the shader parameters in the HTML or layer a colour grade/blend mode over it.
- Runs only 2 s at 1920x1080: loop or stretch it under longer shots, and check the loop seam before relying on it. The motion is procedural, so it will not follow your audio; sync cuts by eye or layer your own spectrum.

## Use it for
- Podcast clip or audiogram background
- Music-promo or lyric-video visualizer plate
- Voice-over scene where something should move under narration
- AI voice or assistant talking indicator

## Avoid when
- Accurate audio visualisation or beat-synced work
- Non-audio topics

## Pairs with
- SFX: the audio itself: voiceover, music or a synth pad; add light blip/bleep accents on peaks.
- Looks: sine-wave, strands, light-edge.
