---
slug: cursor-zoom-follow
name: Zoom Follow Cursor
category: Cursors / -
kind: component
install: npx hyperframes add cursor-zoom-follow
duration_s: 5.8
aspect: fits host
tech: []
mood: [screencast, product, smooth, professional]
energy: medium
pace: medium
tags: [auto-zoom, screen-recording, camera, cursor-follow, dashboard, spring, tutorial, click-ring]
---
## Look
A light 'Revenue' dashboard (KPI cards, line chart, top-plans list) on a near-black field. The camera pushes in to about 1.8x toward the first click on a date dropdown, follows the cursor with a springy trail, rings each click (dropdown choice, Export button flipping to 'Exported'), then eases back out to the full screen as the cursor leaves. Pale blue-grey UI, blue accent; the motion is the Screen Studio-style auto-zoom feel.

## How it's built
- DOM + GSAP camera primitive; the host screen is scaled and translated, so a real screenshot can be dropped in.
- Variables: image (your screenshot; empty shows the built-in dashboard), zoom 1.8 (range 1.2-2.6), click1_x/y 68.5/7.5, click2_x/y 50/48.5 and a third click, accent.
- Envelope 5.8s: zoom in 0.1-0.95s, clicks at 0.95s, 2.55s and later, ease out as the cursor exits.
- Click points are % of the screenshot, so you must measure where the UI controls are.

## Use it for
- Software tutorial: add auto-zoom to a screen-recording-style walkthrough using a screenshot
- SaaS demo/landing video where the viewer must see small UI
- 'Click here then here' product walkthrough in a YouTube tutorial
- App store/Product Hunt preview clip

## Avoid when
- Real footage - it works on a still image, not a live screen video
- Hosts needing more than 3 click points without edits

## Pairs with
- SFX: click ticks with a light thump at each press, soft zoom whoosh on the push-in and the pull-out, optional subtle UI success chime on 'Exported'.
- Looks: ui-focus-zoom, cursor-glyph-trail, oversized-cursor
