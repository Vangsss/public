---
slug: yt-logo-intro
name: Logo Intro Sequence
category: Blocks / -
kind: block
install: npx hyperframes add yt-logo-intro
duration_s: 6.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [clean, editorial, friendly, minimal]
energy: low
pace: medium
tags: [logo, intro, youtube, title, stamp, lined-paper, channel, arrow-chip]
---
## Look
Pale warm-grey lined board with faint horizontal pen lines. A dark circular logo stamp 'YT' pops in at centre, a small tracked kicker 'LET'S DIVE IN' appears beneath, then gives way to the bold title 'yt-logo-intro' with a small red arrow chip. Everything holds calmly at the end.

## How it's built
- DOM + GSAP (power2.out/in, back.out(1.5) stamp pop); line distortion seeded so renders are repeatable.
- In-file CONFIG: scheme light/dark, logoType text or image, logoText='YT', logoSrc, kicker, title, arrow on/off, lines {count: 12, distort: 10}, dropShadow, animationIn/Out.
- 6 s; intro and outro fades are ~8% and ~6% of duration.
- Not exposed as composition variables; edit CONFIG.

## Use it for
- Channel or series intro sting for a creator with a simple logo
- Episode title card ('LET'S DIVE IN' + episode name)
- Brand-intro for an educational or essay channel
- Sponsor or segment sting using the logo stamp

## Avoid when
- Rich, dramatic cinematic openers
- Logos with fine detail that fall apart in a small circle

## Pairs with
- SFX: stamp thud/pop on the logo (~0.3 s), paper slide or pen tick for the kicker, soft whoosh into the title, light click on the arrow chip.
- Looks: logo-outro (end), gooey-split, extruded-logo.
