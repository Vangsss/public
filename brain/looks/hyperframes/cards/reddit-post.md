---
slug: reddit-post
name: Reddit Post Card
category: Social Overlays / -
kind: block
install: npx hyperframes add reddit-post
duration_s: 5.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [clean, dark, social, informative]
energy: low
pace: medium
tags: [reddit, post-card, upvotes, comments, social-proof, overlay, dark, story]
---
## Look
A dark navy frame with a dark-grey Reddit-style post card centred, showing a blue 'r/' avatar, 'r/hyperframes' and 'u/placeholder_user . 3h', a bold white title and a dim body line, plus small action chips (upvote 4.2k, comments 328, Share). Midway the vote chip turns orange-red and ticks to 4.3k, then the card fades. Dark mode Reddit, white text, one orange accent.

## How it's built
- DOM + GSAP, 5 s at 1920x1080, DM Sans; inline SVG icons.
- No variables; edit subreddit, username, title, body, vote count in the source.
- Vote count animates with an orange highlight on upvote.
- Card is transparent-friendly for overlaying on footage.

## Use it for
- Reading a Reddit post aloud in a story-time, AITA or confession video.
- Social-proof quote card in a commentary video.
- Tech news video citing a community thread.
- Template for fake-screenshot style 'someone posted this' beats (disclose fictional).

## Avoid when
- Passing off fake posts as real in factual content.
- Light-mode themes without restyling.

## Pairs with
- SFX: soft pop as the card lands, small tick plus upvote 'bloop' on the vote change, subtle fade-out swish.
- Looks: x-post, yt-comment-card, thread-message-stack
