---
slug: soft-blob-touch
name: Soft Blob Touch
category: Product Demo / -
kind: component
install: npx hyperframes add soft-blob-touch
duration_s: 4.0
aspect: fits host
tech: [canvas, gsap]
mood: [soft, organic, calm, dreamy]
energy: low
pace: slow
tags: [blob, grain, particles, touch, canvas, organic, abstract, interaction]
---
## Look
A round cluster of fine white-lilac grain dots glows on a near-black purple background, slowly drifting internally. A small bright touch dot approaches from the left, the cloud bulges toward it, then springs back and settles with no hard edges anywhere. Monochrome lavender-white; very gentle.

## How it's built
- Canvas 2D particle blob drawn in a GSAP onUpdate loop; deterministic.
- Variables: touch_x (66), touch_y (38) as percent, touch_at (1.6 s), grain (fine), accent (green), exit (none).
- Deformation uses attraction bulge then a velocity-preserving spring recovery.
- 4 s default; no assets or fonts.

## Use it for
- Abstract backdrop for a wellness, meditation or AI-assistant intro.
- Symbolising 'touch', 'interaction' or 'response' in an app ad.
- B-roll behind a calm voiceover or title.
- Loopable ambient background for a podcast video.

## Avoid when
- Needs literal content or readable text; it carries none.
- High-energy edits.

## Pairs with
- SFX: soft airy pad/swell under the idle, tiny finger tap or soft pop at touch (~1.6 s), gentle elastic wobble sound on recovery.
- Looks: cosmic-orb, vfx-liquid-background, grain-field
