---
slug: lt-color-block
name: Lower Third — Color Block
category: Text & captions / Lower Thirds
kind: block
install: npx hyperframes add lt-color-block
duration_s: 4.8
aspect: 16:9 1920x1080 transparent overlay
tech: [gsap]
mood: [energetic, bold, sports, modern, saturated]
energy: high
pace: fast
tags: [lower-third, color-block, blue, league-gothic, slide-in, overshoot, name, youtube, overlay]
---
## Look
A saturated royal-blue (#2756ff) block with a soft blue glow slides in from the left with a back-ease overshoot; inside, a tall condensed white League Gothic name and a small mono role line (Space Mono). The sheet shows the name semi-faded on frame one, then the full block static; it slides slightly left and fades on exit.

## How it's built
- DOM + GSAP: block x to 0 over 0.5 s with back.out(1.4) at 0.1 s; name and role y/opacity at 0.3 / 0.4 s.
- Exit ~4.3 s: block x -60 px and fade 0.35 s; hidden at 4.75 s.
- Text is edited directly in the HTML (no declared variables); the 4.8 s clip is a transparent 1920x1080 overlay meant to sit on a track above footage, so the preview sheet shows it on white.
- Fonts League Gothic + Space Mono; single accent #2756ff, easy to retint to a brand colour.
- Glow shadow is baked into the box-shadow; keep it if you recolour.

## Use it for
- Name tag for athletes, gamers or hosts in a high-energy YouTube video.
- Brand-coloured speaker tags: swap the blue for your channel colour.
- Sports or event highlight reel: player name pop at the start of each clip.
- Tech review: reviewer or product-name tag in a clean studio shot.

## Avoid when
- Muted, cinematic or documentary pieces.
- Footage that is already predominantly blue (block vanishes).

## Pairs with
- SFX: Punchy whoosh into the overshoot at 0.1 s; Low thud on landing at ~0.4 s; Quick swish out at ~4.3 s.
- Looks: lt-bold-block, lt-stack-bars
