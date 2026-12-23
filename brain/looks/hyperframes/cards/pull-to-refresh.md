---
slug: pull-to-refresh
name: Pull to Refresh
category: Product Demo / -
kind: component
install: npx hyperframes add pull-to-refresh
duration_s: 4.0
aspect: fits host
tech: [gsap]
mood: [clean, app-like, smooth, techy]
energy: low
pace: medium
tags: [mobile, pull-to-refresh, list, spinner, rubber-band, ui-prop, app-demo, loading]
---
## Look
A dark navy phone-shaped panel with an 'Activity' header, search bar and four list rows (teal avatar tiles, white titles). The list is pulled down with rubber-band resistance, three teal dots at the top grow and spin, then the list snaps back to rest and a small 'updated' label appears top-right. Very restrained: dark blue-black, teal accent, white text.

## How it's built
- DOM + GSAP with a CSS custom property --ptr-progress driving the pull visuals.
- Timeline: nonlinear drag (power2.out) to threshold, label swap 'Pull' to 'Release' at ARM_AT, hand-off (power3.out) to bounded spinner, spin loops sized to ACTIVE_DURATION (~0.58 s per spin), then exact snap back to rest.
- Variables: pullDistance (120), spinnerStyle ('ring' vs dots).
- Declares hf:sfx cues for refresh-commit; no assets or fonts needed.
- 28 KB source; IN/OUT scale with host duration.

## Use it for
- Mobile app promo showing a feed refreshing with new content.
- Tutorial on a gesture ('pull down to update') in an app walkthrough.
- Transition beat that reveals fresh data after a loading moment.
- Vertical 9:16 UI mock sequence stacked with other UI props.

## Avoid when
- Wide 16:9 compositions where a phone panel would sit tiny in the middle.
- You need real app footage; this is a stylised mock.

## Pairs with
- SFX: soft tactile tick when it arms, subtle pop/click on commit, light chime or swipe on the settle and 'updated' label.
- Looks: notification-cascade, toggle-flip, state-chip-rail
