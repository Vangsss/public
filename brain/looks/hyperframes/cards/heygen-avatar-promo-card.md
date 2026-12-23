---
slug: heygen-avatar-promo-card
name: HeyGen Avatar Promo Card
category: Showcases / -
kind: block
install: npx hyperframes add heygen-avatar-promo-card
duration_s: 10.0
aspect: 9:16 1080x1920
tech: [audio, gsap, video]
mood: [clean, promotional, editorial, bright]
energy: medium
pace: medium
tags: [promo, offer-card, avatar, mosaic, discount, vertical, pills, cta]
---
## Look
A pale blue-white vertical card with a HeyGen logo and a big black serif headline 'Your avatar, by HeyGen.', a small sans subhead, then a sliding mosaic of tiles: cyan logo tile, real people talking to camera, '25% OFF' in serif, a dark 'CODE GEN25' tile with cyan type. The mosaic scrolls horizontally in two rows while two outlined pills (4K AVATARS, NO CAMERA NEEDED) sit below. Light, airy, with cyan accents.

## How it's built
- DOM + GSAP with <video> tiles and an audio track; 1080x1920, 10 s; fonts AvatarDisplay (serif) and AvatarSans.
- 17 variables including brandLogo, titleLine1/2, subhead, pill1/pill2, code/offer text and tile media.
- Mosaic rows are two offset marquee tracks; swap in your own clips or stills.
- Brand-specific default content; replace logo and copy.

## Use it for
- Vertical promo ad for a discount code or offer.
- Affiliate/sponsor reads on Shorts and TikTok with a mosaic of results.
- Product launch card showing multiple example outputs.
- Template for any 'headline + moving gallery + pills' ad.

## Avoid when
- Landscape-only placements.
- Videos needing intense motion; the mosaic scroll is gentle.

## Pairs with
- SFX: soft marquee whoosh as tiles glide, pop on the offer tile, upbeat light sting/ping when the code appears.
- Looks: message-thread-reveal, slack-notification-ad, app-showcase
