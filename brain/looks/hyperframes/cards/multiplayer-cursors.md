---
slug: multiplayer-cursors
name: Multiplayer Cursors
category: Cursors / -
kind: component
install: npx hyperframes add multiplayer-cursors
duration_s: 6.0
aspect: fits host
tech: [gsap]
mood: [collaborative, glowy, techy, soft]
energy: low
pace: medium
tags: [multiplayer, collaboration, cursors, name-labels, presence, glow, figma-style, team]
---
## Look
A dark navy canvas with a faint rounded workspace panel. Four to five neon-coloured pointers (green, sky blue, orange, pink, teal) with matching name chips (Ana, Ken, Wen, Mia...) start spread out around a grey dot, then drift together into a tight cluster at the centre, each with a soft glow and gentle authored drift. Minimal, dark, pastel-neon.

## How it's built
- DOM + GSAP primitive; SVG pointers with token-derived colours and glows.
- Variables: cursorCount 4, labels 'Ana,Ken,Wen,Mia'.
- 6.0s: reveal from spread positions, glide to a shared centre zone, hold with drift.
- Intended to prove live collaboration/presence without product specifics.

## Use it for
- 'Collaborate in real time' feature promo for a team tool
- Slide in a SaaS explainer about multiplayer editing
- Community/team teaser (many users converging)
- Background motion for a collaboration landing section

## Avoid when
- You need visible product UI behind the cursors - the panel is empty
- Warm, human brand tones - this is cool/techy

## Pairs with
- SFX: airy pad swell as pointers converge, soft individual pings as each cursor lands, gentle low hum under the hold.
- Looks: avatar-cloud, cursor-marquee-select, device-frame-stage
