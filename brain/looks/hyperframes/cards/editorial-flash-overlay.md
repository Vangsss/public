---
slug: editorial-flash-overlay
name: Editorial Flash Overlay
category: Social Overlays / -
kind: block
install: npx hyperframes add editorial-flash-overlay
duration_s: 4.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [punchy, editorial, clean, warm]
energy: high
pace: fast
tags: [flash, overlay, camera-flash, transition, impact, social, white-flash, transparent]
---
## Look
A transparent overlay that sits on top of your footage (the sheet shows only a woman presenting in a bright room, with no flash visible in the sampled frames). At the hit time a neutral-warm white wash slams to 0.92 opacity in 0.04 s, then fades out over about 0.18 s with a couple of extra light layers, like a camera flash popping. The effect is a one-frame-feeling burst, not a persistent graphic.

## How it's built
- DOM + GSAP, 4 s at 1920x1080 with a transparent body; a single finite timeline, so it is seek-safe.
- Hit time is a constant in the source (default near the start), edit to move the flash.
- Layered: #ef-wash (opacity 0.92 in with power4.in, out with power3.out) plus gradient light layers.
- No variables, assets or fonts.

## Use it for
- Cut between two shots to simulate a camera snapshot.
- Punch-in on a social reveal or product name.
- Beat-synced flash on the downbeat of a music edit.
- Pairing with a freeze-frame to mark the 'photo taken' moment.

## Avoid when
- Photosensitive-audience content; keep flashes sparse and short.
- Dark moody scenes where a warm white flash feels cheap.

## Pairs with
- SFX: camera shutter click with a bright pop at the hit, quick airy whoosh into it, short high-frequency ring-out.
- Looks: freeze-frame-dressing, vfx-shatter, caption-kinetic-slam
