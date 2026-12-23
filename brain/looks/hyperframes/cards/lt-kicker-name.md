---
slug: lt-kicker-name
name: Lower Third — Kicker Name
category: Text & captions / Lower Thirds
kind: block
install: npx hyperframes add lt-kicker-name
duration_s: 4.8
aspect: 16:9 1920x1080 transparent overlay
tech: [gsap]
mood: [editorial, modern, punchy, tech, youtube]
energy: medium
pace: medium
tags: [lower-third, kicker, eyebrow, mint, archivo-black, episode, cardless, podcast, overlay]
---
## Look
A mint (#46e5b7) eyebrow tag with dark mono text (EPISODE 47) pops in above a heavy white Archivo Black name (MAYA CHEN) with a deep text shadow, and a thin mint baseline draws beneath. In the sheet the name is ghosted on frame one then solid; the baseline retracts at the end while the name lifts and the kicker slides up and out.

## How it's built
- DOM + GSAP: kicker slides up with back.out(2) at 0.1 s, name back.out(1.5) at 0.32 s, baseline scaleX at 0.5 s.
- Exit ~4.25-4.32 s: baseline collapses, name lifts 16 px and fades, kicker rises 40 px; hidden at 4.75 s.
- Text is edited directly in the HTML (no declared variables); the 4.8 s clip is a transparent 1920x1080 overlay meant to sit on a track above footage, so the preview sheet shows it on white.
- Fonts Archivo Black + Space Mono; accent #46e5b7 hard-coded.
- Cardless: relies on text shadow for legibility.

## Use it for
- Episode number plus guest name on a podcast or interview series.
- Series label on a YouTube show ('PART 2' / name of the topic).
- Speaker tag with category kicker, e.g. 'SPONSOR' or 'EXPERT' above the name.
- Recurring-segment ID in a news-style or magazine edit.

## Avoid when
- Bright footage; white text and shadow will struggle.
- Cases that need a solid, always-legible background.

## Pairs with
- SFX: Pop on the kicker tag at 0.1 s; Whoosh as the name rises at ~0.3 s; Soft tick when the baseline finishes at ~0.9 s.
- Looks: lt-accent-underline, lt-side-rule
