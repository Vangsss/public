---
slug: camcorder-hud
name: Camcorder HUD
category: Motion & effects / Camera
kind: block
install: npx hyperframes add camcorder-hud
duration_s: 4.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [nostalgic, authentic, creator, lo-fi]
energy: low
pace: slow
tags: [camcorder, hud, rec, vlog, overlay, battery, timecode, handheld]
---
## Look
A viewfinder overlay on live-action footage of a young man talking to camera in a bright room (the demo plate is a video of him holding a camcorder). Top-left shows a red REC dot and 'REC', top-right a white battery icon, bottom-left 'JAN 01 2000 12:00 AM' and bottom-right 'SP - 16:9' with a running 00:00:00 timecode that ticks each second. White thin type with soft shadow, flat and unobtrusive.

## How it's built
- DOM + GSAP overlay; a timeline-driven counter ('seconds' state ease none) updates the timecode via onUpdate, so it is seek-safe.
- 4.0s 1920x1080 overlay; the date text is an editable placeholder and everything is responsive to the host size.
- The REC dot blinks; layout is position:absolute over whatever clip you put beneath.
- Footage in the sample is demo content, not part of the component.

## Use it for
- Vlog or 'found footage' look over talking-head clips
- Nostalgic/Y2K camcorder aesthetic for memory or throwback montages
- Behind-the-scenes segments in a creator video
- Horror/found-footage style intros

## Avoid when
- Premium corporate videos - the look is lo-fi
- Full tape-glitch effect (this is only the HUD, no grain/VHS)

## Pairs with
- SFX: camera beep when REC starts, faint tape-motor hum bed, shutter click or focus beep at cuts, light tape-stop sound at the end.
- Looks: camera-shake, yt-camera-move, motion-blur
