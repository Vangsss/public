---
slug: offset-path-traveler
name: Offset Path Traveler
category: Product Demo / -
kind: component
install: npx hyperframes add offset-path-traveler
duration_s: 4.0
aspect: fits host
tech: [gsap]
mood: [clean, techy, calm, minimal]
energy: low
pace: medium
tags: [path, traveler, chip, svg-path, status-label, deploy, product-demo, motion-path]
---
## Look
A tiny pill chip reading 'Deploying' travels along a faint dashed S-curve inside a dark rounded panel, rotating to follow the path tangent. Palette is near-black navy with a soft violet glow at the top and a pale slate chip with a green/blue accent dot. It enters on a curve, drifts along the path, then exits on a curve; the contact sheet shows it sitting late on the path in most frames, so motion is slow and subtle.

## How it's built
- DOM + GSAP; traveler position driven by an authored SVG path, updated in an onUpdate render function (progress 0 to 0.72 on entry with power3.out, then slow sine drift, then to 1 with power2.in).
- Entry/exit durations (IN/OUT) scale down automatically if the host duration is under the base; default composition 4 s @30 fps.
- Variables: path (SVG d string), traveler_label ('Live preview'), accent (green).
- Traveler is a slot (data-slot=traveler) so any element can replace the chip; no external assets or fonts.
- Component has no size of its own; it takes size and duration from the host composition.

## Use it for
- Showing a request/packet/token moving between two points in a tech explainer.
- A 'deploying / syncing / uploading' status beat in a dev or SaaS product video.
- Lower-contrast decorative motion behind narration in a calm screen-recording section.
- Template path for a custom icon travelling a branded route (swap the chip for a logo).

## Avoid when
- You need a punchy, attention-grabbing beat; this is quiet and low contrast.
- Viewer will watch on a small phone screen; the dashed line and tiny label get lost.

## Pairs with
- SFX: soft whoosh on entry (~0.2 s), very light tick/blip at path midpoint, gentle fade-out swish on exit.
- Looks: state-chip-rail, telemetry-hud, screen-flow-carousel
