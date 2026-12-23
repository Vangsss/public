---
slug: cursor-glyph-trail
name: Cursor Glyph Trail
category: Cursors / -
kind: component
install: npx hyperframes add cursor-glyph-trail
duration_s: 3.5
aspect: fits host
tech: [gsap]
mood: [instructional, clean, friendly, light]
energy: medium
pace: medium
tags: [tutorial, cursor-trail, step-markers, settings, dotted-path, numbered-steps, how-to, ui-demo]
---
## Look
A white Settings window ('Notifications' page with Email digest toggle, Frequency Daily/Weekly/Monthly and Save changes) on pale grey. The arrow flies in leaving a dotted blue trail, clicks the digest toggle, drops a numbered '1' marker, moves to Weekly (marker 2), then Save changes (marker 3) where the button turns to a check 'Saved'. Each step's trail fades as the next begins. Light neutral UI with blue dots.

## How it's built
- DOM + GSAP sub-composition; trail dots are spaced by distance along the path.
- Variables: glyphs '', density med, path sweep, fade 0.5, accent green, exit none (host may replace arrow via a slot).
- Envelope 3.5s: moves at 0.1/1.1/2.1s (0.5s each), clicks 0.8/1.8/2.8s, hold, optional 0.45s exit.
- Numbered markers make the sequence legible without narration.

## Use it for
- Step-by-step software tutorial where steps must be countable
- Onboarding walkthrough for an app (1-2-3 flow)
- Quick 'three clicks to set this up' Short
- Support/help-centre video snippets

## Avoid when
- Fast-cut hype edits - it is a deliberate instructional pace
- If the steps are more than ~3 within the default duration

## Pairs with
- SFX: soft pointer swish along each move, click tick on every marker pop, small success ding on 'Saved'.
- Looks: cursor-text-select, cursor-zoom-follow, oversized-cursor
