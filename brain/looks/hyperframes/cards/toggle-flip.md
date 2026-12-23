---
slug: toggle-flip
name: Toggle Flip
category: Product Demo / -
kind: component
install: npx hyperframes add toggle-flip
duration_s: 4.0
aspect: fits host
tech: [gsap]
mood: [playful, clean, tactile, bold]
energy: medium
pace: fast
tags: [toggle, switch, ui-prop, settings, physical, overshoot, green, app-ui]
---
## Look
An oversized iOS-style toggle on a dark navy card with a small 'Dark mode' label. The white thumb presses, squashes slightly, flips across with overshoot while the track cross-fades from grey-slate to bright green; the sheet shows it sitting in the on state, then fading back. Very high-contrast: white thumb, green track, deep navy.

## How it's built
- DOM + GSAP; thumb overshoot, track colour crossfade, soft press-compress before release.
- Variables: direction (on), label ('Auto-save'), size (40).
- Called the reference prop of the ui-props family; 4 s default.
- No assets or fonts.

## Use it for
- Settings feature demo, e.g. 'turn on dark mode' / 'auto-save'.
- Punchline beat: 'one switch' in a product ad.
- Before/after style cut: flip the toggle then cut to the changed scene.
- Tutorial step highlights in phone-screen videos.

## Avoid when
- You need subtle UI; this is deliberately oversized.
- Brand palette clash; recolour the green accent first.

## Pairs with
- SFX: crisp click at press, satisfying toggle thunk/pop on flip, soft bright confirm blip.
- Looks: pull-to-refresh, state-chip-rail, spring-stack-shuffle
