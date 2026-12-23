---
slug: cta-close
name: CTA Close
category: Motion Scenes / -
kind: component
install: npx hyperframes add cta-close
duration_s: 3.5
aspect: fits host
tech: [gsap]
mood: [warm, elegant, confident]
energy: low
pace: slow
tags: [cta, closing, end-card, call-to-action, serif, button, outro, hold]
---
## Look
On a warm cream page the large serif line "Ship your first film" fades in word by word, then a single purple pill button "Get started free" pops beneath it with one overshoot. After that everything holds completely still.

## How it's built
- GSAP: per-word fade for the action line, one capsule pop with a single overshoot, no exit.
- Variables: `action_line` ("Make it happen"), `button_label` ("Start now"), `accent`, `exit` (none).
- Serif display face (looks like EB Garamond); sheet shows light theme, defaults to dark tokens.
- 3.5 s.

## Use it for
- Closing CTA for a brand film or course trailer.
- Subscribe/enroll prompt at the end of a YouTube video.
- Launch teaser final frame.
- Newsletter or waitlist sign-up outro.

## Avoid when
- Fast, loud promos; this is quiet.

## Pairs with
- SFX: Soft whoosh per word, gentle pop on the button, light shimmer.
- Looks: cta-lockup, store-badge-lockup
