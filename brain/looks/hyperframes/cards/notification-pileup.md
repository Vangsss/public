---
slug: notification-pileup
name: Notification Pileup
category: Motion & effects / Effects
kind: component
install: npx hyperframes add notification-pileup
duration_s: 8.0
aspect: fits host
tech: [gsap]
mood: [anxious, dramatic, tech, mobile]
energy: high
pace: fast
tags: [notifications, overload, pileup, stack, phone, agitate, pressure, apps]
---
## Look
A dark navy phone-like panel with a soft cyan glow at the top. Notification rows (coloured letter icons: Messages, Calendar, Mail, Updates, Tasks, Drive, Security, Social, Notes) land one after another at the top and push the earlier ones down, accelerating until a dense tower of nine fills the panel. It then holds as a packed stack. Navy, mint and cyan icon tiles with white text.

## How it's built
- DOM + GSAP; each new card lands at the top and pushes the existing stack downward with accelerating pacing.
- Variables: count 7 (range 4-10), speed 1 (0.5-2), showBadges yes|no.
- Envelope: IN_BASE 3.30s (stage settles, every card arrives with accelerating gaps), elastic HOLD, fixed OUT; 8.0s default; never timeScale.
- Mobile-native shorthand for interruption and overload.

## Use it for
- 'You get too many notifications' problem beat in a productivity or digital-wellbeing video
- Agitating attention overload before presenting a solution
- Ad creative for a focus/inbox app
- Comedy beat of mounting pings

## Avoid when
- Calm, reassuring tones
- If you need real app names - letters are placeholders

## Pairs with
- SFX: stacking ping/ding sounds with accelerating rate and rising pitch, phone buzz vibrations, a dense tense drone, then silence or cut.
- Looks: overwhelm-surround, device-frame-stage, touch-indicator
