---
slug: yt-comment-card
name: Comment Cards
category: Social Overlays / -
kind: block
install: npx hyperframes add yt-comment-card
duration_s: 8.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [casual, clean, social, dark]
energy: low
pace: medium
tags: [youtube-comments, comment, typewriter, avatar, likes, overlay, audience, top-left]
---
## Look
On dark navy 16:9, a column of YouTube-style comments typing in at the left: an initials avatar (PW blue, FR pink-red), '@pixelwaves 2 days ago', text typing out per character ('Your videos are the best!'), then thumbs-up count (47) and REPLY, followed by a second comment ('That camera move at 0:12 though' with a fire emoji). Small white text on dark, small footprint.

## How it's built
- DOM + GSAP, 8 s at 1920x1080; no fonts or assets; avatar either image or initials chip.
- No variables; edit comment list (user, time, text, likes) in the source.
- Per-character typewriter with avatar pop and likes row; comments stack down.
- Designed to overlay on footage; background is transparent in practice.

## Use it for
- Showing audience comments over B-roll in a response or milestone video.
- Highlighting positive reviews in an ad.
- Story or skit where commenters react.
- Using it to reply to a viewer comment.

## Avoid when
- Needs larger scale for phone viewing; text is small.
- Do not fabricate real commenters' names.

## Pairs with
- SFX: keyboard clicks with the typewriter, soft pop on avatar, light tick on like count.
- Looks: reddit-post, x-post, yt-lower-third
