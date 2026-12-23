---
slug: x-post
name: X Post Card
category: Social Overlays / -
kind: block
install: npx hyperframes add x-post
duration_s: 5.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [clean, dark, social, informational]
energy: low
pace: medium
tags: [x-post, tweet, twitter, engagement, social-proof, overlay, dark, quote]
---
## Look
A dark teal-navy tweet card centred on a darker navy 16:9 frame: round avatar, 'Hyperframes' with blue verified tick, handle, X logo top-right, body text with a blue #YourHashtag, timestamp and a row of reply, repost, like, views, bookmark and share icons. Midway the like icon turns pink and the count ticks up (10.9K to 11.0K+), then the card fades. Dark mode X with pink like accent.

## How it's built
- DOM + GSAP, 5 s at 1920x1080, Inter; inline SVG icons.
- No variables; edit display name, handle, post text, timestamp and counts in the source.
- Like action animates the heart colour (#f91880) and count.
- Transparent-friendly overlay.

## Use it for
- Quoting a tweet in news or commentary videos.
- Social-proof beat of a viral post about your product.
- Tweet-reading storytime.
- Announcement card with fictional but labelled text.

## Avoid when
- Fake quotes presented as real; label parody or mock content.
- Tiny text on mobile; scale up the card.

## Pairs with
- SFX: soft pop as the card lands, a bright heart 'pop' when it likes, subtle whoosh in/out.
- Looks: reddit-post, blue-sweater-intro-video, tiktok-follow
