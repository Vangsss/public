---
slug: news-ticker
name: News Ticker
category: Text & captions / Lower Thirds
kind: block
install: npx hyperframes add news-ticker
duration_s: 7
aspect: 16:9 1920x1080 transparent overlay
tech: [gsap]
mood: [broadcast, premium, techy, urgent, polished]
energy: high
pace: medium
tags: [news-ticker, breaking, live, broadcast, crawl, headline, lower-third, dark-glass, overlay]
---
## Look
A wide dark-glass broadcast bar sliding up from the bottom: a red LIVE / GLOBAL DESK badge on the left, a white Inter headline ribbon with one word highlighted in pink-red ('prototype'), a small UTC clock chip at top-right, and a second row with a darker BREAKING label and a continuously scrolling crawl of headlines with cyan percentage chips. It enters with a staggered power4 rise and a light glint sweeping across, then the crawl runs to the end.

## How it's built
- DOM + GSAP; shell y/opacity power4.out at 0 s (0.52 s), brand x slide at 0.08 s, headline text and time/label staggered 0.5-0.55 s.
- A 'flash' highlight travels x to 2040 px in 0.86 s at 0.34 s; the crawl is a long linear (ease none) tween over the rest of the 7 s.
- No declared variables: edit headline, highlighted word, crawl items and clock text directly in the HTML.
- Font Inter; palette #050b15 / #e11d2e / #ffffff / #9f1220 / #f8fafc.
- Overlay on transparency; placed over footage on a higher track.

## Use it for
- Breaking-news parody or genuine news-recap video on YouTube.
- Tech-news roundup where the crawl lists the week's headlines.
- Live-event recap or stream highlight with a LIVE badge.
- Intro of a commentary video: puts a headline on screen while the host talks.

## Avoid when
- Short-form vertical: the bar is built for 1920x1080 and the crawl text gets tiny.
- Anything not about news or updates; it reads as a news broadcast.

## Pairs with
- SFX: Rising swoosh or short news-bumper stinger at 0 s; Glint/zing as the light sweep crosses at ~0.35-1.2 s; Low bed or soft ticking under the crawl; subtle click on the BREAKING label.
- Looks: lower-third-bild, lt-stack-bars
