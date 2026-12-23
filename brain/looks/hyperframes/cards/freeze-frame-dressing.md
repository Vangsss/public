---
slug: freeze-frame-dressing
name: Freeze-Frame Dressing
category: Social Overlays / -
kind: block
install: npx hyperframes add freeze-frame-dressing
duration_s: 4.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [editorial, collage, playful, social]
energy: medium
pace: medium
tags: [freeze-frame, cutout, sticker, paper, tape, collage, social, background-removed]
---
## Look
Over a live shot of a woman in a striped sweater, the subject is cut out with a white sticker outline and the background behind her goes frozen. A translucent paper sheet drops in with tilted red and yellow corner shapes and small yellow tape strips, a brief white flash covering the hit. After the flash the cutout stays in front of the paper layout, with warm greys, red, yellow and white.

## How it's built
- DOM + GSAP, 4 s at 1920x1080, transparent body; flash opacity 0.95 in 0.06 s then 0.24 s out, paper fades to 0.64 at hit+0.04.
- Layers: flash, paper, tape and coloured corners driven by one finite timeline.
- Needs a background-removed subject layer or freeze-frame supplied by the host edit.
- No variables or assets.

## Use it for
- Introducing a speaker or guest with a freeze-frame sticker style name card.
- Reaction or meme beat where the subject freezes with collage framing.
- Social explainer cutting from talking head to 'magazine cut-out' look.
- Highlighting a moment in an interview video.

## Avoid when
- Footage without a clean subject cutout.
- Formal brand-safe corporate videos.

## Pairs with
- SFX: camera shutter click and flash pop, paper slap/whoosh as the sheet lands, tape peel or rustle, soft thud of the freeze.
- Looks: editorial-flash-overlay, yt-lower-third, caption-editorial-emphasis
