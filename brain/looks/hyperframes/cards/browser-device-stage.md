---
slug: browser-device-stage
name: Browser Device Stage
category: Product Demo / -
kind: component
install: npx hyperframes add browser-device-stage
duration_s: 5
aspect: fits host
tech: [gsap, video]
mood: [clean, product, neutral]
energy: low
pace: slow
tags: [browser, device, mockup, screen, window, product-demo, ui-slot, screenshot]
---
## Look
A pale frame holds a browser window titled app.example.com with a sidebar, header and skeleton cards; one settle entrance, a readable hold, then the layout swaps to a different skeleton arrangement (screen swap). It is soft, light and low contrast.

## How it's built
- GSAP, with device chrome options (browser, window or phone) and a screen slot for img/video/HTML.
- Variables: `chrome` (browser), `title` (app.example.com), `swap_at` (0), `accent`, `exit`.
- Provide your screenshot or screen recording in the slot; video supported.
- 5 s.

## Use it for
- Product demo shot of a web app.
- Screen recording presented inside device chrome.
- Showing two screens with a swap in a walkthrough.
- Landing-page tour.

## Avoid when
- Live-action scenes.

## Pairs with
- SFX: Soft whoosh on entry, UI click on screen swap.
- Looks: multi-device-splay, light-sweep-pass
