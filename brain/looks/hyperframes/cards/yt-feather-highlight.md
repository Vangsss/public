---
slug: yt-feather-highlight
name: Feathered Spotlight
category: Motion & effects / Effects
kind: component
install: npx hyperframes add yt-feather-highlight
duration_s: 5
aspect: 16:9 1920x1080
tech: [gsap]
mood: [focused, explainer, soft]
energy: low
pace: medium
tags: [youtube, spotlight, highlight, dim, feather, focus, annotation, tutorial]
---
## Look
A blue-to-violet gradient holds two rounded boxes marked A and B. The frame dims to a dark indigo except a soft feathered ellipse around A, which glides across to B and finally lifts completely. The mask edge is blurry and organic, not a hard cut-out.

## How it's built
- DOM/CSS mask where hole position and size are CSS variables, animated by GSAP so the spotlight can glide between targets.
- Font Inter; accent #2a7fff and #7d5cff.
- No declared variables; move coordinates per target in the source.
- 5 s, 1920x1080.

## Use it for
- Guide attention across a UI or code screen in a tutorial.
- Highlight one row in a table or chart while the voiceover explains it.
- Step-by-step walkthrough of a dashboard.
- Pointing at details in a product-review screen capture.

## Avoid when
- Content that fills the whole frame with no breathing space.

## Pairs with
- SFX: Soft airy swoosh as the spotlight travels from A to B; Subtle low sine hum while dimmed.
- Looks: yt-circle-pointer, focus-swap
