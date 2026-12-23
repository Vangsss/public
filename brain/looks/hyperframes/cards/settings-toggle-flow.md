---
slug: settings-toggle-flow
name: Settings Toggle Flow
category: Motion & effects / Effects
kind: component
install: npx hyperframes add settings-toggle-flow
duration_s: n/a
aspect: fits host
tech: []
mood: [clean, product, light, friendly]
energy: low
pace: medium
tags: [settings, toggle, switch, preferences, ui-flow, captions, brand-kit, active-state]
---
## Look
A near-white blue-tinted page with a white rounded card appearing and listing three preference rows with toggle switches: 'Auto captions / Generate timed captions' (on, black), 'Brand kit / Apply saved colors' (on), 'Sound effects / Layer subtle UI sounds' (off, grey). After the card pops in the toggles animate in turn, then it settles; very low contrast, tiny UI. Black, white and light grey with no accent colour.

## How it's built
- Plain HTML/CSS composed flow driven by a paused GSAP timeline (no tech tag, no variables).
- Edit the row labels/descriptions and initial toggle states in markup.
- Palette neutral (#ffffff, #18181b, #e4e4e7, #f8fafc, #71717a); duration n/a (~3s in preview).
- Content is small - scale or crop for video.

## Use it for
- 'Turn on auto captions / brand kit / SFX' step in an editing-tool tutorial
- Showing a settings panel in a SaaS demo
- Quick list of features being toggled on
- Template for custom toggle-flow scenes

## Avoid when
- Dramatic storytelling
- Scenes where the toggle must be big and obvious (pair with oversized-cursor)

## Pairs with
- SFX: small click for each toggle flip, soft pop as the card appears, light chime when switches turn on.
- Looks: cursor-glyph-trail, oversized-cursor, onboarding-stepper-flow
