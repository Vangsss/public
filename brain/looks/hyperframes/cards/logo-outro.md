---
slug: logo-outro
name: Logo Outro
category: Blocks / -
kind: block
install: npx hyperframes add logo-outro
duration_s: 6.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [cinematic, polished, dark, brand]
energy: medium
pace: medium
tags: [logo, outro, end-card, tagline, url-pill, brand, glow, reveal]
---
## Look
Near-black stage. A multi-colour logo (the default is the Figma mark: red, pink, purple, blue, green) assembles piece by piece with a purple glow bloom, settles in the centre, and a white tagline 'Nothing great is made alone.' fades in with a small URL pill underneath. Clean, quiet hold at the end.

## How it's built
- DOM + GSAP (power2/3/4 out, back.out(1.7)) with SVG logo pieces assembling in sequence, glow bloom, tagline and pill fade-ins.
- 6 s; no exposed variables, so replace the SVG pieces, tagline and URL pill text in the HTML (font Inter).
- Default colours: #0a0a0f background, accents #F24E1E, #A259FF, #FF7262. Swap the demo logo before publishing; it is a third-party mark.
- Needs a logo that can be split into separate pieces to look as good.

## Use it for
- End card of a YouTube video with logo, tagline and website link
- Brand sign-off at the end of an ad or product demo
- Channel outro before end screen elements
- Podcast video outro with show name and URL

## Avoid when
- Logos that cannot be split into pieces without redrawing
- Light-theme branding unless background is changed

## Pairs with
- SFX: light whoosh/click as pieces snap together (~0.3-1.5 s), warm bloom swell, short tonal logo sting, subtle UI tick on the URL pill.
- Looks: frost-sequence-camera-orbit or extruded-logo before it; yt-logo-intro for a YouTube-specific sting.
