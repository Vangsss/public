---
slug: canopy-part-title
name: Canopy Part Title
category: 3D / 3D motion
kind: block
install: npx hyperframes add canopy-part-title
duration_s: 12.0
aspect: 16:9 1920x1080
tech: [canvas, gsap, three, webgl]
mood: [organic, moody, cinematic, calm]
energy: medium
pace: slow
tags: [title, chapter, nature, leaves, three-js, dark, reveal, documentary]
---
## Look
Near-black green frame with 3D leaf clusters sweeping in from the edges in glossy emerald greens. Leaves part to reveal the pale sage headline 'Understory' in a bold Helvetica-style sans, centred; a second, bigger leaf sweep wipes the frame, then 'Move slowly' appears with a few stray leaves left drifting. Soft, unhurried, jungle-canopy feel.

## How it's built
- WebGL via three.js on a canvas with a GSAP master timeline; leaves are instanced meshes swept past a camera, seek-driven so frames render deterministically.
- Two headlines, one per sweep, over ~12 s; variables: headline1='Understory', headline2='Move slowly', font=Helvetica, fontWeight=900, background=#020805.
- Performance knobs: leafCount=170 per sweep, stayCount=5 leaves left behind, sweepSpeed=1, retainedBreeze=1.
- Heavy (60 KB source); needs WebGL in the render environment. Headline text is auto-fit (fontSize=1 means auto).

## Use it for
- Chapter title between sections of a nature or travel documentary
- Opening title for a slow-living / wellness / sustainability channel
- Two-beat statement card: topic then punchline ('Understory' / 'Move slowly') in a mood piece
- Cutaway interstitial in a brand film for an outdoor or eco product

## Avoid when
- Fast tech or finance content; the pacing is too slow and the green palette is hard to rebrand
- Long titles, since the font is auto-fit and the text reads small against the foliage

## Pairs with
- SFX: foliage rustle / leaf whoosh on each sweep (~0.3 s and ~5 s), soft low swell under the hold, light wind bed, airy sub-boom as the big leaves cover the frame.
- Looks: fits after aurora or nebula ambience; follows into mk-specs-list or a plain lower-third. Pairs with starfield/snow only if you want a night variant.
