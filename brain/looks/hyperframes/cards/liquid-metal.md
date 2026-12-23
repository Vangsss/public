---
slug: liquid-metal
name: Liquid Metal
category: Blocks / -
kind: block
install: npx hyperframes add liquid-metal
duration_s: 2.0
aspect: 16:9 1920x1080
tech: [canvas]
mood: [premium, liquid, sleek, metallic]
energy: medium
pace: slow
tags: [orb, liquid-metal, chrome, sphere, mercury, shader, hero, webgpu]
---
## Look
A silvery mercury sphere on black with swirling reflective ripples and jagged white highlights at top and bottom. The surface looks like it is slowly sloshing; colour is mostly grey, white and cold blue.

## How it's built
- Single full-frame <canvas data-shader="LiquidMetal"> from the Shaders library (shaders.com, MIT); no GSAP timeline (data-no-timeline), motion is computed from seek time by the shader.
- Requires WebGPU in the render/preview environment (data-requires-webgpu); installs compositions/lib/shaders.iife.js plus one HTML file.
- No editable variables exposed; to restyle, edit the shader parameters in the HTML or layer a colour grade/blend mode over it.
- Runs only 2 s at 1920x1080: loop or stretch it under longer shots, and check the loop seam before relying on it.

## Use it for
- Hero orb for a high-end tech, crypto or AI product teaser
- Abstract logo-reveal plate where text overlays the centre
- Looping visual for a music release or podcast cover
- Intro background for a premium channel opener

## Avoid when
- Warm, organic or cheerful styles
- When you need sharp edges and flat shapes

## Pairs with
- SFX: low metallic drone, mercury-like bloops and liquid slosh, glassy ring on highlights, deep sub swell.
- Looks: chrome-orb, obsidian, plastic.
