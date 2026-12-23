---
slug: hw-scribble-transition
name: Scribble Transition
category: Transitions / CSS Transitions
kind: block
install: npx hyperframes add hw-scribble-transition
duration_s: 2.2
aspect: 16:9 1920x1080
tech: [gsap]
mood: [playful, hand-drawn, bold, energetic, graphic]
energy: high
pace: fast
tags: [transition, scribble, overlay, hand-drawn, orange, wipe, cover, hard-cut, cartoon]
---
## Look
Orange-yellow (#ffb020) zig-zag scribble bands draw across a white frame, piling up until the frame is fully covered, then clear in the opposite way. In the sheet the first frame has a lone dot, the second frame has loose bands across, the third is solid orange, the fourth solid orange again, and the last mostly clear.

## How it's built
- DOM + GSAP, 2.2 s, overlay block spanning the host's cut: scribble bands accumulate to a solid backstop (coverage guaranteed ~0.85-1.35 s) while the host hard-cuts beneath, then the scribble clears.
- Palette just #ffb020; recolour in the CSS to brand.
- Needs a transparent root so it overlays your A and B clips.
- Place the cut between scenes inside the covered window.

## Use it for
- Playful cut between segments in a vlog, kids' or craft video.
- Scene change in a doodle-style explainer.
- Topic switch in a comedy sketch.
- Comic-book or notebook-style transition into a new chapter.

## Avoid when
- Corporate, luxury or cinematic pieces.
- Dark footage where the bright orange cover is jarring.

## Pairs with
- SFX: Marker scribble or fast pencil scratches along the draw-on; Pop or bonk at full coverage (~1 s); Reverse swish on the clear.
- Looks: mk-clone-wall-transition, transitions-cover
