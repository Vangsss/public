---
slug: scan-band
name: Scan Band
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add scan-band
duration_s: 3.5
aspect: fits host (component; preview shown 16:9)
tech: [gsap]
mood: [sleek, techy, dark, premium, precise]
energy: medium
pace: medium
tags: [wordmark, scan, sweep, chromatic, glitch-lite, logo-reveal, text, diagonal, brand]
---
## Look
Bold white wordmark ('SCAN MODE' in the sheet, HYPERFRAMES by default) on near-black with a faint inner frame. A narrow diagonal band sweeps across once and, only inside the band, reveals red (#ff3158) and cyan (#36efff) offset copies that distort the letters; afterwards the clean wordmark settles and holds. The sheet catches the band mid-word in frame two.

## How it's built
- DOM + GSAP, 3.5 s: 0.45 s fade-in, 1.65 s sweep, 0.45 s fade-out.
- Variables: wordmark (default 'HYPERFRAMES'), band_angle (12 deg).
- Fringe copies are clipped to the moving band, so the rest of the word stays clean.
- Palette #f7f8fa / #0b0c0e / #ff3158 / #36efff.

## Use it for
- Brand or channel name reveal in a tech or gaming intro.
- Product name sting at the start of a launch video.
- Quick title that wants a hint of glitch without wrecking legibility.
- Logo ident at the end of a video.

## Avoid when
- Warm or organic brands.
- Light backgrounds without recolouring.

## Pairs with
- SFX: Scan-line whoosh or laser sweep as the band crosses; Short glitch crackle in the band; Clean low hit as the wordmark settles.
- Looks: rgb-glitch-text, titlecard-lockup
