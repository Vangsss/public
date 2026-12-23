---
slug: torn-paper-rip
name: Torn Paper Rip
category: Motion & effects / Effects
kind: component
install: npx hyperframes add torn-paper-rip
duration_s: 2.4
aspect: fits host
tech: [gsap, video]
mood: [tactile, cinematic, editorial]
energy: high
pace: fast
tags: [transition, paper, tear, rip, chapter, scene-change, texture, video-wipe]
---
## Look
A harbour-sunset video (purple sky, orange glow, boats) is torn away from left to right along a ragged white fibrous edge, lifting off on a soft shadow. Underneath sits a pale blue-grey card with small tracked caps "CHAPTER TWO" and a large condensed serif "The morning after". The tear takes well under a second and the title holds.

## How it's built
- GSAP + SVG paper filter with a mask following a jagged tear edge; the outgoing layer holds video.
- Variables: `direction` (left-to-right), `tone` (cream), `roughness` (55).
- Expects a video/image slot for the outgoing scene and a destination scene; tech list includes video.
- 2.4 s total; the tear itself is quick.

## Use it for
- Chapter divider between sections of a documentary or vlog.
- Scrapbook-style transition in a travel or memory video.
- Reveal a title card after a cold open.
- Moving from archive footage to a present-day interview.

## Avoid when
- Clean corporate or UI-demo edits; the paper texture clashes.

## Pairs with
- SFX: Paper rip foley synced to the tear (~0.3-0.8 s); Low soft thud when the sheet drops away; room tone under the title.
- Looks: whip-pan-cut, zoom-through-transition
