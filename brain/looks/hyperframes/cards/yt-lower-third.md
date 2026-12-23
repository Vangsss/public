---
slug: yt-lower-third
name: YouTube Lower Third
category: Social Overlays / -
kind: block
install: npx hyperframes add yt-lower-third
duration_s: 4.5
aspect: 16:9 1920x1080
tech: [gsap]
mood: [clean, friendly, simple, youtube]
energy: low
pace: medium
tags: [youtube, subscribe, lower-third, channel-card, overlay, cta, white-pill, end-screen]
---
## Look
A white rounded pill containing a HeyGen avatar, channel name, '82.2K subscribers' and a black Subscribe button, floating on a dark navy 16:9 frame. The pill pops in with a slight grey wash, the button flips to a check-marked 'Subscribed', the pill holds, then fades away. White, black, no red; very compact.

## How it's built
- DOM + GSAP, 4.5 s at 1920x1080, DM Sans; inline SVG.
- No variables; edit channel name, subscriber count and avatar in the source.
- State swap from Subscribe to Subscribed with a small press scale.
- Position over the lower-left of footage; transparent background.

## Use it for
- Subscribe nudge mid-video or at the end.
- Channel intro in the first 10 s.
- Sponsor or guest channel credit card.
- Collab video promoting another channel.

## Avoid when
- Non-YouTube platforms.
- Frames where the lower third collides with burned-in captions.

## Pairs with
- SFX: mouse click or soft tap, bright subscribe 'ding' on Subscribed, light swoosh in and out.
- Looks: tiktok-follow, instagram-follow, freeze-frame-dressing
