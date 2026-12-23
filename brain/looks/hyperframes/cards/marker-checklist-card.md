---
slug: marker-checklist-card
name: Marker Checklist Card
category: Motion Scenes / -
kind: component
install: npx hyperframes add marker-checklist-card
duration_s: 4.5
aspect: fits host
tech: [gsap]
mood: [handmade, friendly, editorial]
energy: medium
pace: medium
tags: [marker, handwritten, checklist, paper, circle, underline, notes, hand-drawn]
---
## Look
A tilted cream paper card on a dark green stage gets a maroon marker headline "THE POWER OF ONE FILE" with an underline and a hand-drawn ellipse around "ONE", then three typewriter-labelled rows (WRITE / HTML, RENDER / IN 4K, SHIP / TODAY) whose check marks draw themselves.

## How it's built
- GSAP with SVG stroke draw-on for underline, ellipse and checks.
- Fonts: Permanent Marker and Courier Prime; variables `top`, `mid`, `circled`, `rest`, `l1`...; `circled` word gets the ellipse.
- Needs those Google fonts available at render time.
- 4.5 s.

## Use it for
- Hand-drawn summary of 3 steps or benefits.
- "What I learned" recap card in a vlog.
- Checklist/steps for a tutorial's intro.
- Social carousel-style recap in a Short.

## Avoid when
- Slick corporate brand pieces.

## Pairs with
- SFX: Marker scribble on each stroke, paper rustle, small pencil-tick on checks.
- Looks: whiteboard-ink, notes-typing
