---
slug: lower-third-bild
name: Lower Third — BILD Style
category: Text & captions / Lower Thirds
kind: block
install: npx hyperframes add lower-third-bild
duration_s: 8
aspect: 16:9 1920x1080 transparent overlay
tech: [gsap]
mood: [news, tabloid, bold, flat, german-press]
energy: medium
pace: medium
tags: [lower-third, news, breaking, bild, tabloid, exclusive, name-tag, label, overlay]
---
## Look
A tight-fit white headline bar in dark-grey Barlow Condensed caps (BILD EXKLUSIV) with a hard red (#dd0000) edge shadow on the right and bottom, and a small solid-red tag beneath with white caps (SONDERBERICHT). It sits bottom-left and, in the contact sheet, is already fully present in every frame: there is no entrance or exit animation, just a hard appear and a hard cut at 8 s.

## How it's built
- DOM + GSAP, but the timeline only does a visibility cut at the end (t = data-duration, 8 s); there is no entrance tween.
- Two real variables via __hyperframes.getVariables: TXT_MAIN_1_Line (default 'BILD EXKLUSIV') and TXT_SUB (default 'Sonderbericht').
- Text boxes are sized to the text (tight-fit), so long strings grow the white bar and its red shadow rather than wrapping.
- Font: Barlow Condensed; colours white / #dd0000 / #212529 are hard-coded in CSS.
- Gotcha: because it is static you must add your own pop-in (or just cut it) in the edit.

## Use it for
- Breaking-news style tag on a commentary or reaction video ('EXKLUSIV' / 'EXCLUSIVE' + one-line context).
- Label for leaked or rumour segments in a tech-news channel.
- Tabloid-parody joke overlay in a meme edit.
- Source/credit tag (e.g. 'Quelle: ...') in the first seconds of a clip being discussed.

## Avoid when
- Premium or calm brand pieces; the red-on-white tabloid look is loud.
- When you want an animated entrance; use lt-stack-bars or lt-bold-block instead.

## Pairs with
- SFX: Short news-sting hit or tick on the cut-in at 0 s; Subtle paper/stamp thud if you add a pop-in; Quick swish if you animate your own wipe.
- Looks: news-ticker, lt-stack-bars
