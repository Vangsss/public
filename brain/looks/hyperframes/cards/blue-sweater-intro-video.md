---
slug: blue-sweater-intro-video
name: Blue Sweater Intro Video
category: Showcases / -
kind: block
install: npx hyperframes add blue-sweater-intro-video
duration_s: 12.0
aspect: 16:9 1920x1080
tech: [audio, gsap]
mood: [warm, editorial, clean, creator]
energy: medium
pace: medium
tags: [creator-intro, x-profile, follow-card, ai-prompt, cursor, cream, 12s, social]
---
## Look
Warm cream background with big black Helvetica text that types 'Introducing' then 'blue x sweater', with a teal mouse cursor pointing at each word. An AI prompt bar slides in, a long prompt types out ('Recommend one X creator...'), an Opus 5.0 selector and red send button appear, and it resolves into a floating X-style profile card for 'joe sai' with a black Follow button and the cursor hovering. Soft off-white, black, teal cursor, red accent; calm and neat.

## How it's built
- DOM + GSAP with embedded audio mix (assets/sfx/integrated-melodic-tech-mix.wav) and an avatar image (assets/joe-sai-avatar.png); 12 s at 1920x1080.
- No variables; copy for the prompt, handle and card is hard-coded in 41 KB of source.
- Multiple data-start sequences at 0.38, 1.38, 2.04, 2.76 and later for text, prompt typing and card reveal.
- Fonts: Helvetica Neue and Georgia fallbacks.

## Use it for
- Creator-intro or 'follow me' clip for social channels.
- Template for a recommendation-based channel intro: prompt in, profile card out.
- Podcast guest or collab announcement ending on a follow card.
- Intro for a creator-economy or AI-tools video.

## Avoid when
- Anything that is not X/Twitter-style; strong social-platform styling.
- Dark-themed or high-energy intros.

## Pairs with
- SFX: keyboard tap-tap-tap on typing, soft mouse click and UI pop, gentle melodic tech sting (already in the audio) and a swoosh into the card.
- Looks: x-post, tiktok-follow, instagram-follow
