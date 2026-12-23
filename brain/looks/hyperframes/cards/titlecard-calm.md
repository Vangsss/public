---
slug: titlecard-calm
name: Titlecard Calm
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add titlecard-calm
duration_s: 4
aspect: fits host (component; preview shown 16:9)
tech: [gsap]
mood: [calm, minimal, elegant, quiet, premium]
energy: low
pace: slow
tags: [title-card, kicker, headline, calm, minimal, chapter, intro, fade-up, breather]
---
## Look
A quiet dark card: a tiny mono kicker (QUIET CONFIDENCE) and a generous white grotesque headline ('Clarity over noise') fade upward, drift almost imperceptibly while holding and then exit cleanly. The first frame has the headline very faint, then it sits left-aligned inside the dark panel.

## How it's built
- DOM + GSAP, 4 s: 1.2 s arrival (kicker first, headline follows), hold with micro-drift, 0.55 s fade-with-rise exit.
- Variables: headline ('Less, but better'), kicker ('DESIGN PRINCIPLE').
- Palette #f7f7f2 / #b8c0cc on a dark or light panel.
- Extremely restrained: no accent, no extra elements.

## Use it for
- Chapter or section title in a long-form essay or documentary.
- Breather card between intense segments.
- Thesis statement before a calm B-roll sequence.
- Quote card in an interview.

## Avoid when
- Hype or fast-cut edits.
- Anything needing a logo or tagline lockup; use titlecard-lockup.

## Pairs with
- SFX: Low airy tone or soft pad; Very soft whoosh at 0 s; Silence or room tone for the hold.
- Looks: titlecard-lockup, soft-blur-in
