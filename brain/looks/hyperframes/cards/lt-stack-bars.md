---
slug: lt-stack-bars
name: Lower Third — Stack Bars
category: Text & captions / Lower Thirds
kind: block
install: npx hyperframes add lt-stack-bars
duration_s: 4.8
aspect: 16:9 1920x1080 transparent overlay
tech: [gsap]
mood: [bold, broadcast, punchy, graphic, sports]
energy: high
pace: fast
tags: [lower-third, stacked-bars, wipe, broadcast, yellow, black, archivo-black, two-bar, overlay]
---
## Look
Two stacked bars: a black name bar (white Archivo Black caps) wipes in from the left and a yellow (#ffd23f) role bar with dark mono caps wipes in from the right just after. The sheet's first frame catches the role bar mid-wipe ('ENTIST' visible), then both bars hold; exit wipes them away in opposite directions.

## How it's built
- DOM + GSAP clip-path wipes: name bar inset(0 0% 0 0) at 0.1 s (0.5 s power4.out), role bar at 0.34 s.
- Exit ~4.25 s: role bar wipes off to the right, name bar to the left at 4.32 s; hidden at 4.75 s.
- Text is edited directly in the HTML (no declared variables); the 4.8 s clip is a transparent 1920x1080 overlay meant to sit on a track above footage, so the preview sheet shows it on white.
- Fonts Archivo Black + Space Mono; colours #141518 / #ffffff / #ffd23f.
- Opaque bars, so legible on any footage.

## Use it for
- Broadcast-style name plus title for interviews, panels or sports commentary.
- Two-line information: name on top, team/role below.
- Debate or roundtable video: swap role bar colour per side.
- Event coverage where each speaker gets a clear identifier.

## Avoid when
- Soft or luxury aesthetics.
- Anything where the hard wipe motion competes with a busy scene.

## Pairs with
- SFX: Swish/whoosh on the left wipe at 0.1 s; Second whoosh in the opposite direction at ~0.34 s; Reverse double-swish on exit.
- Looks: lt-bold-block, lower-third-bild
