---
slug: shared-axis-z
name: Shared Axis Z
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add shared-axis-z
duration_s: n/a
aspect: fits host (component; preview shown 16:9)
tech: []
mood: [ui, modern, clean, spatial, product]
energy: medium
pace: medium
tags: [shared-axis, z-axis, scale, depth, drill-in, ui-motion, transition, card, analytics]
---
## Look
A UI-style white card: an 'Overview' tile with an icon and 'Analytics / Reports / Settings' chips scales out and is replaced by a big 'Zoom context' headline with three stat tiles (24.8k sessions, 3.4s avg time, 91% retention). The new view swells from small (in) or settles from large (out), giving a drill-down depth feel; the card itself stays on a light grey field.

## How it's built
- DOM, scale-based shared-axis transition driven by CSS variables; no libraries listed.
- Variables: direction (in default / out), depth (shallow / standard / deep), tone (ink / paper / accent).
- Palette #18181b / #fafafa / #34d399.
- The preview layout is a demo; your content goes in the incoming view.

## Use it for
- Drill-down from overview to details in a dashboard or SaaS demo.
- Zoom-into-detail moments in a screen-recorded product tour.
- Feature highlight where a section expands into its own full view.
- Back-out transition when 'zooming out' to the overview.

## Avoid when
- Cinematic or character-driven edits.
- Non-UI scenes; it reads as an app interaction.

## Pairs with
- SFX: Soft UI tap on the 'click'; Airy zoom swish or pop as the view scales; Tick when stat tiles settle.
- Looks: shared-axis-y, transitions-scale
