---
slug: cursor-drag-drop
name: Drag and Drop Cursor
category: Cursors / -
kind: component
install: npx hyperframes add cursor-drag-drop
duration_s: 3.6
aspect: fits host
tech: []
mood: [product, clean, organised, tutorial]
energy: medium
pace: medium
tags: [drag-drop, kanban, task-board, cursor, ui-demo, productivity, card, settle]
---
## Look
A light grey kanban board with 'To do (4)' and an empty 'In progress (0)' column; coloured tag chips and avatars sit on white task cards. The cursor grabs 'Fix checkout validation', the card lifts with a shadow and slight tilt, is carried across, drops into the empty column with a small settle while the list below closes the gap and counts update (3 / 1). The cursor drifts away. Calm light UI with blue accent.

## How it's built
- DOM sub-composition (no tech tagged); #root letterboxes a 1920x1080 board into the host clip.
- Variables: card_label 'Fix checkout validation', accent '#0a84ff', tone light|dark.
- Envelope 3.6s: arrive 0-0.5, grab 0.7, carry 0.9-2.0, drop 2.0, drift aside 2.6, exit last 0.5s.
- Card tilt and lockstep carry follow the cursor position so it stays glued to the pointer.

## Use it for
- Project-management or Notion/Trello-style product promo
- 'Move it to In progress' step in a workflow tutorial
- Explaining agile/kanban in a business explainer
- SaaS feature teaser about drag-and-drop ordering

## Avoid when
- Heavy, dramatic edits - it is a quiet UI beat
- Needs a card layout different from the default board

## Pairs with
- SFX: pick-up click, soft paper-lift whoosh, tiny thud on drop, subtle tick as counters update.
- Looks: cursor-marquee-select, magnetic-cursor, device-frame-stage
