---
slug: sine-wave
name: Sine Wave
category: Blocks / -
kind: block
install: npx hyperframes add sine-wave
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [minimal, clean, audio, techy]
energy: medium
pace: medium
tags: [wave, sine, audio, oscilloscope, minimal, shader, glow, webgpu]
---
## Look
A thick, soft-edged white-grey wave line rolling across black, two full periods visible, moving smoothly sideways. No colour; like an oscilloscope or voice waveform.

## How it's built
- Single full-frame <canvas data-shader="SineWave"> from the Shaders library (shaders.com, MIT); no GSAP timeline (data-no-timeline), motion is computed from seek time by the shader.
- Requires WebGPU in the render/preview environment (data-requires-webgpu); installs compositions/lib/shaders.iife.js plus one HTML file.
- No editable variables exposed; to restyle, edit the shader parameters in the HTML or layer a colour grade/blend mode over it.
- Runs only 2 s at 1920x1080: loop or stretch it under longer shots, and check the loop seam before relying on it.

## Use it for
- Fake voice-waveform behind a podcast or voiceover clip
- Minimal loop behind a quote or lyric text
- Audio-reactive-looking motif for a music or radio brand
- Transition accent as a wave crosses the frame

## Avoid when
- Real audio-reactive needs (use waveform instead)
- Colourful design briefs

## Pairs with
- SFX: low sine-tone hum or soft synth drone, tonal blips; nothing percussive.
- Looks: waveform, strands, light-edge.
