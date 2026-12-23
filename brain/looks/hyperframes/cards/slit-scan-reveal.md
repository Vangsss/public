---
slug: slit-scan-reveal
name: Slit Scan Reveal
category: Motion Scenes / -
kind: component
install: npx hyperframes add slit-scan-reveal
duration_s: 4
aspect: fits host
tech: [canvas, gsap]
mood: [experimental, smooth, designerly]
energy: medium
pace: medium
tags: [slit-scan, canvas, time-smear, logo-reveal, mark, reveal, abstract, art]
---
## Look
On a pale blue-white page a purple ring with a dark centre dot arrives smeared and jittered across rows, as if recorded with time offsets per scanline, and the offsets collapse until a crisp mark holds. It begins mostly empty and ends on the clean ring.

## How it's built
- Canvas painter draws row slices of one pure position function evaluated at t minus offset(row).
- Variables: `axis` (rows), `spread` (0.45), `resolve_at` (2.2 s), `accent`, `exit`.
- Authored subject drawn in code; replace with your mark.
- 4 s.

## Use it for
- Experimental logo reveal.
- Glitchy-but-smooth title transition.
- Arty opener for a design channel.
- Time-smear effect on a hero shape.

## Avoid when
- Corporate, conservative tone.

## Pairs with
- SFX: Granular sweep, digital swell and a soft click when it resolves.
- Looks: particle-image-reveal, stitched-text-draw
