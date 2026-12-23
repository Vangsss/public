---
slug: lt-clean-bar
name: Lower Third — Clean Bar
category: Text & captions / Lower Thirds
kind: block
install: npx hyperframes add lt-clean-bar
duration_s: 4.8
aspect: 16:9 1920x1080 transparent overlay
tech: [gsap]
mood: [clean, corporate, friendly, minimal, light]
energy: low
pace: medium
tags: [lower-third, white-card, interview, podcast, clean, orange-accent, montserrat, corporate, overlay]
---
## Look
A minimal white card with a vertical orange-red (#ff5a36) tab on its left edge, black Montserrat name 'Dr. Maya Chen' and a small grey role line. The card wipes in left-to-right with a clip-path while the accent tab grows vertically; the sheet shows a ghosted name on the first frame as it fades up, then a static card. Exit is a small downward slide and fade.

## How it's built
- DOM + GSAP: card clip-path reveal 0.55 s power3.out at 0.1 s, tab scaleY at 0.28 s, name and role y/opacity at 0.34/0.44 s.
- Exit ~4.3 s: card y +18 px and fade over 0.35 s; hidden at 4.75 s.
- Text is edited directly in the HTML (no declared variables); the 4.8 s clip is a transparent 1920x1080 overlay meant to sit on a track above footage, so the preview sheet shows it on white.
- Font Montserrat; accent #ff5a36, ink #0f1115, role grey #5a6170 are hard-coded.
- White card is readable on dark or mid-tone footage; on very bright shots it will blend into the background.

## Use it for
- Interview or podcast guest name over a talking head in a corporate or explainer video.
- Presenter ID in a webinar/course recording.
- Team-member intros in an agency or company culture video.
- Product-reviewer credit when the footage is dark or desaturated.

## Avoid when
- Bright white-wall interviews (card disappears).
- Gritty, high-energy edits where the soft card feels too polite.

## Pairs with
- SFX: Soft airy whoosh on the card wipe at 0.1 s; Light UI tick when the tab lands at ~0.3 s; Faint swish on the downward exit.
- Looks: lt-soft-pill, lt-dark-card
