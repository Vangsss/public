---
slug: lt-side-rule
name: Lower Third — Side Rule
category: Text & captions / Lower Thirds
kind: block
install: npx hyperframes add lt-side-rule
duration_s: 4.8
aspect: 16:9 1920x1080 transparent overlay
tech: [gsap]
mood: [technical, minimal, modern, cool, documentary]
energy: low
pace: medium
tags: [lower-third, side-rule, vertical-bar, league-gothic, mono, mint, cardless, tech, overlay]
---
## Look
A thin vertical mint (#46e5b7) bar grows downward beside a condensed white League Gothic name (DR. MAYA CHEN) with a dark shadow, and a faint mono role line (JetBrains Mono) slides in beside it. In the sheet the layout is identical across all frames, so after a short entrance it sits still; exit collapses the bar and lifts the text.

## How it's built
- DOM + GSAP: bar scaleY 0 to 1 in 0.5 s at 0.1 s, name slides x to 0 at 0.26 s, role at 0.38 s (all power3.out).
- Exit ~4.25-4.32 s: role fades, name lifts 14 px, bar collapses; hidden at 4.75 s.
- Text is edited directly in the HTML (no declared variables); the 4.8 s clip is a transparent 1920x1080 overlay meant to sit on a track above footage, so the preview sheet shows it on white.
- Fonts League Gothic + JetBrains Mono; accent #46e5b7.
- Role text is small and pale; enlarge it for 1080p mobile viewing.

## Use it for
- Tech or coding tutorial: presenter name and handle.
- Documentary subject ID where a calm, technical tone is wanted.
- Interview with a researcher or engineer.
- Gaming or esports stream overlay name with handle in the role line.

## Avoid when
- Bright footage.
- Small-screen vertical edits unless you scale the text up.

## Pairs with
- SFX: Light whoosh as the bar grows at 0.1 s; Quiet digital blip as the role line lands; Soft swish out.
- Looks: lt-accent-underline, lt-dark-card
