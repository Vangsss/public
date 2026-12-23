---
slug: lt-accent-underline
name: Lower Third — Accent Underline
category: Text & captions / Lower Thirds
kind: block
install: npx hyperframes add lt-accent-underline
duration_s: 4.8
aspect: 16:9 1920x1080 transparent overlay
tech: [gsap]
mood: [clean, documentary, minimal, modern, editorial]
energy: low
pace: medium
tags: [lower-third, name, interview, cardless, underline, mint, documentary, podcast, overlay]
---
## Look
Cardless lower third: a white condensed Oswald name with a heavy soft drop shadow, a thin mint (#46e5b7) rule drawing under it left-to-right, and a faint mono role line (Space Mono) that fades in below. In the contact sheet the name and underline are there from the first sampled frame and the role line is very pale against white, because the shadow-for-footage design only reads over a picture.

## How it's built
- DOM + GSAP; t=0.1 name rises 0.55 s power3.out, t=0.3 rule scaleX 0 to 1 (power4.out), t=0.46 role fades up.
- Exit starts ~4.25 s: role fades, rule scales back to 0, name lifts 16 px and fades; wrapper hidden at 4.75 s.
- Text is edited directly in the HTML (no declared variables); the 4.8 s clip is a transparent 1920x1080 overlay meant to sit on a track above footage, so the preview sheet shows it on white.
- Fonts Oswald + Space Mono; accent colour #46e5b7 is hard-coded, change it to your brand colour in the CSS.
- No background card, so legibility depends on the text-shadow; check it over busy or bright footage.

## Use it for
- Guest name and job title in a talking-head interview when the shot is dark enough for white text.
- Speaker ID in a documentary or essay video the first time someone appears.
- Location/date stamp over B-roll with the role line swapped for 'Tokyo, 2019'.
- Chapter-style label on a vlog where a card would feel too corporate.

## Avoid when
- Bright or white backgrounds (text and shadow will wash out).
- When the brand needs a visible block or logo bar.

## Pairs with
- SFX: Soft whoosh or air swish at 0.1 s as the name rises; Tiny tick/click as the rule finishes drawing at ~0.8 s; Gentle reverse swish on the exit at ~4.3 s.
- Looks: lt-kicker-name, lt-side-rule
