---
slug: lt-soft-pill
name: Lower Third — Soft Pill
category: Text & captions / Lower Thirds
kind: block
install: npx hyperframes add lt-soft-pill
duration_s: 4.8
aspect: 16:9 1920x1080 transparent overlay
tech: [gsap]
mood: [friendly, soft, modern, social, approachable]
energy: medium
pace: medium
tags: [lower-third, pill, rounded, status-dot, scale-pop, montserrat, white, interview, overlay]
---
## Look
A rounded white pill with a soft shadow, a small coral status dot on the left, black Montserrat name (Dr. Maya Chen) and grey role text. It scale-pops in with a back-ease; the sheet's first frame shows the empty pill before its text fades in, then the finished pill holds, and it shrinks slightly and fades on exit.

## How it's built
- DOM + GSAP: pill scale/y/opacity back.out(1.7) at 0.1 s, dot back.out(3) at 0.4 s, name and role x/opacity at 0.42 / 0.5 s.
- Exit ~4.3 s: pill scale 0.94, y +14 px, fade 0.35 s; hidden at 4.75 s.
- Text is edited directly in the HTML (no declared variables); the 4.8 s clip is a transparent 1920x1080 overlay meant to sit on a track above footage, so the preview sheet shows it on white.
- Font Montserrat; colours #ffffff / #ff5a36 / #0f1115 / #5a6170 hard-coded.
- The status dot suggests 'live' or 'online'; retint or remove for other uses.

## Use it for
- Creator or guest ID in a casual vlog or Q&A.
- Live-stream style 'on air' tag with the dot as a live indicator.
- Social/Reels talking-head name tag (scale it up for 9:16).
- Friendly corporate intros: team and customer testimonials.

## Avoid when
- Serious, newsy or dark cinematic edits.
- Bright white backgrounds (pill disappears).

## Pairs with
- SFX: Bubbly pop on the scale-in at 0.1 s; Small blip when the dot lands at ~0.4 s; Soft pop-out on exit.
- Looks: lt-clean-bar, lt-dark-card
