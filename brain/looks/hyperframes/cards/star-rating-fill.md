---
slug: star-rating-fill
name: Star Rating Fill
category: Data & charts / Data
kind: component
install: npx hyperframes add star-rating-fill
duration_s: 4.0
aspect: fits host
tech: [gsap]
mood: [trust, clean, premium, dark]
energy: low
pace: medium
tags: [star-rating, review, app-store, rating, social-proof, counter, fractional, yellow]
---
## Look
A small dark rounded card centred on near-black containing five stars and a bold white number. A grey set of stars is overlaid by a gold layer that sweeps left to right; the number counts up in sync (1.1, 4.7...) and the sweep lands on 4.8 with the last star visibly part-filled. Gold (#ffcc33-style) on charcoal-navy; each star gets a tiny pop as the sweep passes.

## How it's built
- DOM + GSAP; a single clip-path sweep of a coloured star layer over a muted copy - the fractional final star falls out of the clip.
- Variables: rating 0-5 (default 4.8), starCount 5 (clamped 1-10), showValue yes|no.
- 4.0s; counting number is tied to the same sweep.
- Tiny element - it is a component to place on a host scene.

## Use it for
- App-store or review-score proof beat in an app/product video
- Customer satisfaction stat in a sales or testimonial video
- Channel/product rating moment in a review video
- Closing trust badge in an ad

## Avoid when
- As a full-screen scene - it is small and needs a host layout
- Long holds - nothing else moves

## Pairs with
- SFX: rapid rising ticks or sparkle blips as each star fills, a bright ding at the final value, soft shimmer tail.
- Looks: logo-wall, conic-progress-ring, avatar-cloud
