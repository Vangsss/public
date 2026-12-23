---
slug: share-sheet-carousel
name: Share-Sheet Carousel
category: Showcases / -
kind: block
install: npx hyperframes add share-sheet-carousel
duration_s: 7.2
aspect: 9:16 1080x1920
tech: [gsap]
mood: [clean, ios, polished, promotional]
energy: medium
pace: fast
tags: [share-sheet, ios, phone, carousel, accept-button, blur, vertical, product-photos]
---
## Look
A heavily blurred beige photo ground (camera gear) with a crisp white iOS-style share card springing up from the bottom: title 'Share', line 'HyperFrames would like to share a video', a product-photo preview, a cream branded strip, and Decline/Accept buttons. The preview image cuts quickly between five vintage-camera photos while the blurred ground swaps behind it, finishing with a tap highlight on green Accept. Warm neutrals and white with one green accent.

## How it's built
- DOM + GSAP, 1080x1920, ~7.2 s, 11 variables: shareTitle, senderName, itemLabel, stripText, acceptLabel, declineLabel and image slots.
- Sheet springs up, preview cycles on fast cuts, the background image blurs and swaps in sync.
- Uses bundled photo assets; swap in your own product shots.
- Ends on an accept tap with a pressed state.

## Use it for
- Product photo montage in an iOS-share-sheet frame for an ad.
- Teaser that 'shares' a video or asset to the viewer.
- App-install or invitation promos with fast-cut visuals.
- Portfolio carousel for a photographer or brand.

## Avoid when
- Landscape-only edits.
- Slow, contemplative pieces; cuts are fast.

## Pairs with
- SFX: iOS-style pop/spring sound as the sheet rises, quick shutter or camera-click ticks on each preview change, soft UI tap and confirm on Accept.
- Looks: notification-cascade, message-thread-reveal, slack-notification-ad
