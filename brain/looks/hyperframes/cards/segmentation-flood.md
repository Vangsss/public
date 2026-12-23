---
slug: segmentation-flood
name: Segmentation Flood
category: Product Demo / -
kind: component
install: npx hyperframes add segmentation-flood
duration_s: 4.5
aspect: fits host
tech: [canvas, gsap]
mood: [techy, analytical, futuristic, clean]
energy: medium
pace: medium
tags: [computer-vision, segmentation, labels, hud, scanline, ai, canvas, overlay]
---
## Look
On a pale lavender-white background, four soft grey shapes (rectangles and ovals) get flooded top-left to bottom-right by translucent periwinkle masks drawn in stepped scanlines. Each region then gains corner brackets and a small purple label chip (CHASSIS, PAYLOAD, HORIZON, BEACON), a brief 2-frame HUD flicker rides over, and the labelled read settles clean. Light, clinical, precise.

## How it's built
- Canvas 2D redrawn each frame in the timeline onUpdate; region geometry and flood steps are deterministic so seeking is safe.
- Subject is a slot: <template data-slot='segmentation-flood-subject'> (image or HTML) placed in the host document; fallback is a token scene.
- Variables: regions ('Figure, Signal, Ground'), flood_at (0.8 s), flicker (on), accent (green), exit (none).
- Default 4.5 s.
- Gotcha: label count follows the regions list; keep names short.

## Use it for
- 'How AI sees your photo/product' explainers about object detection.
- Tech review overlay labelling parts of a device or scene.
- AI-startup promo showing model output over a screenshot.
- Educational video on image segmentation or autonomous driving.

## Avoid when
- The subject needs to stay unobstructed; masks cover everything.
- Moody dark-mode edits, where the light default background clashes (re-tint accent first).

## Pairs with
- SFX: data-scan blips/stepped digital ticks as masks flood, short glitchy flicker hit, soft confirm ping when labels lock.
- Looks: telemetry-hud, vfx-text-cursor, ui-3d-reveal
