---
slug: slack-notification-ad
name: Slack Notification Ad
category: Showcases / -
kind: block
install: npx hyperframes add slack-notification-ad
duration_s: 12.0
aspect: 9:16 1080x1920
tech: [gsap]
mood: [relatable, dramatic, promotional, modern]
energy: high
pace: fast
tags: [slack, lock-screen, notifications, ad, escalating, vertical, pain-point, payoff]
---
## Look
A purple-to-navy iPhone lock screen with a huge pale clock (9:41, 9:42, 9:45, 9:51 as time jumps) and dark glass notification banners from Slack with colourful logos: requests from Sarah Chen, #social, Leila Haddad, Ben Liu asking for launch videos. The pile escalates until a final HeyGen banner ('Heard you needed some videos?') drops in as the payoff. Deep violet, navy and orange glow, white text.

## How it's built
- DOM + GSAP, 1080x1920, 12 s, 25 variables (request1..N title/text plus payoff banner and brand copy); font NotificationUI.
- Clock time steps forward between notifications; banners stack with a dim dissolve for the older ones.
- Assets: app icons and logos bundled; edit message text to retarget.
- Time labels and dates are hard-coded in source.

## Use it for
- Pain-point-to-solution ad: problems stack up then your product arrives.
- Agency or freelancer promo: 'clients keep pinging you'.
- Relatable skit opener for Shorts on busy workdays.
- SaaS ad that ends on a notification from your brand.

## Avoid when
- Landscape-only or very short edits.
- Brands that cannot legally imitate Slack/iOS styles.

## Pairs with
- SFX: iPhone notification pings and light haptic buzzes per banner, escalating tension riser, positive chime or swell on the HeyGen payoff banner.
- Looks: notification-cascade, message-thread-reveal, heygen-avatar-promo-card
