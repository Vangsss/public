---
slug: instagram-follow
name: Instagram Follow
category: Social Overlays / -
kind: block
install: npx hyperframes add instagram-follow
duration_s: 4.5
aspect: 9:16 1080x1920
tech: [gsap]
mood: [social, clean, dark, friendly]
energy: low
pace: medium
tags: [instagram, follow-button, profile-card, overlay, social, vertical, cta, subscribe]
---
## Look
A vertical dark navy canvas with a floating dark-grey pill card: round white HeyGen avatar, name with blue verified tick, handle and follower count (47.5K followers), and a bright blue Follow button. The button flips to a grey 'Following' with a chevron, the card pulses slightly, and the whole card fades away at the end. Dark navy, white text, Instagram blue.

## How it's built
- DOM + GSAP, 1080x1920, 4.5 s, DM Sans; inline SVG icons.
- No variables; edit avatar, name, handle, count and button text in the source.
- Follow-to-Following state swap with a small press/scale pop.
- Transparent-friendly; position over footage for a CTA overlay.

## Use it for
- Follow CTA overlaid at the end of a Reel or TikTok.
- Creator intro that nudges viewers to follow.
- Social-proof beat showing follower count.
- Template for any profile CTA across platforms with re-skinning.

## Avoid when
- Platforms where Instagram-styled UI is off-brand.
- Tiny phone screens where the card sits too small; scale up.

## Pairs with
- SFX: soft tap/click on the button, pop on the state swap, light whoosh as the card enters and exits.
- Looks: tiktok-follow, x-post, blue-sweater-intro-video
