---
slug: vpn-youtube-spot
name: VPN YouTube Spot
category: Showcases / -
kind: block
install: npx hyperframes add vpn-youtube-spot
duration_s: 7.0
aspect: 16:9 1920x1080
tech: [audio, gsap]
mood: [snappy, apple-like, clean, friendly]
energy: medium
pace: fast
tags: [sponsor-spot, app-store, vpn, phone, install, progress-ring, youtube-insert, sfx]
---
## Look
A bright white/pale-grey frame with a large black headline 'PRIVATE' over blue 'SIMPLY' and 'A calmer way to browse.' on the left, a ghosted 'SAFE' watermark bottom right, and a black iPhone in the centre. The phone shows an App Store search for 'privacy apps', picks the VPN app, taps GET, shows a progress ring counting 87% then 100%, and ends with a green 'Open' button and 'Ready to browse'. White, iOS blue, green accents.

## How it's built
- DOM + GSAP with SVG and an embedded audio track of SFX; 7 s at 1920x1080.
- No variables; edit headline, app name and screens in the 29 KB source.
- Sequence: search list, app page, install ring 0 to 100%, open state.
- SFX are already timed to taps and completion.

## Use it for
- Sponsor insert in a YouTube video for an app, VPN or utility.
- App-install explainer in a 'how to get it' step.
- Short ad for an iOS app launch.
- Template for any 'find, tap, install, done' flow.

## Avoid when
- Dark/edgy channels; the white palette is very corporate-friendly.
- Non-iOS apps unless re-skinned.

## Pairs with
- SFX: tap click on each touch, soft whoosh when the page changes, progress tick or rising pitch during the ring, success ding when it hits 100% (bundled audio).
- Looks: app-showcase, share-sheet-carousel, notification-cascade
