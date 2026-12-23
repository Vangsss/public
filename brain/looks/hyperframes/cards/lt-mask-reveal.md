---
slug: lt-mask-reveal
name: Lower Third — Mask Reveal
category: Text & captions / Lower Thirds
kind: block
install: npx hyperframes add lt-mask-reveal
duration_s: 4.8
aspect: 16:9 1920x1080 transparent overlay
tech: [gsap]
mood: [sleek, modern, cinematic, clean, premium]
energy: medium
pace: medium
tags: [lower-third, mask-reveal, sweep, yellow, montserrat, cardless, clip-path, name, overlay]
---
## Look
A thin yellow (#ffd23f) sweep bar crosses left to right and the heavy white Montserrat name (Dr. Maya Chen) is revealed through a clip-path behind it, with a heavy shadow; a small role line fades up beneath. The sheet catches it mid-reveal (typing cursor-like 'Dr. M' with a yellow bar) and then holds; exit is a reverse clip wipe to the right.

## How it's built
- DOM + GSAP: sweep bar fades in at 0.1 s, travels SWEEP_TRAVEL px in 0.55 s power2.inOut while the name clip-path opens (inset(0 0% 0 0), 0.5 s); role y/opacity at 0.55 s.
- Exit ~4.25-4.3 s: role fades, name clip wipes to inset(0 0 0 100%); hidden at 4.75 s.
- Text is edited directly in the HTML (no declared variables); the 4.8 s clip is a transparent 1920x1080 overlay meant to sit on a track above footage, so the preview sheet shows it on white.
- Fonts Montserrat; sweep colour #ffd23f. Adjust SWEEP_TRAVEL if you change the name length.
- Cardless, so contrast again comes from the text shadow.

## Use it for
- Name reveal over cinematic B-roll or a brand film.
- Presenter ID in a keynote-style video where a card feels heavy.
- Chapter or location title over a drone shot.
- Short quote attribution under a pull-quote.

## Avoid when
- Bright backgrounds.
- Very long names unless SWEEP_TRAVEL is updated.

## Pairs with
- SFX: Quick zip/whoosh synced to the sweep bar at 0.12 s; Tiny shine/ting at the reveal end ~0.65 s; Reverse swish on exit.
- Looks: lt-accent-underline, lt-kicker-name
