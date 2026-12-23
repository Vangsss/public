---
slug: cursor-context-menu
name: Context Menu Cursor
category: Cursors / -
kind: component
install: npx hyperframes add cursor-context-menu
duration_s: 3.9
aspect: fits host
tech: []
mood: [product, clean, modern, tutorial]
energy: medium
pace: medium
tags: [context-menu, right-click, file-manager, ui-demo, duplicate, cursor, macos, saas]
---
## Look
A pale-grey scene with a Finder-like 'Launch assets' window holding file tiles (PDF, video, notes, photo, waveform). The cursor right-clicks the video tile, a white menu blooms from the tip (Open, Rename, Duplicate, Share, Move to Trash), the highlight tracks to Duplicate in blue, it clicks, and a 'Launch film v4 copy.mp4' tile appears with a blue outline. The cursor then drifts aside. Light, Apple-like, with one blue accent.

## How it's built
- DOM-based sub-composition (no tech listed); #root draws its own folder window.
- Variables: items 'Open,Rename,Duplicate,Share,Move to Trash', pick 2 (index), tone light|dark.
- Envelope 3.9s: glide 0-0.5, right-click 0.7, menu 0.77, travel 1.2-1.65, click 1.85, action 2.15, step aside 2.75-3.15.
- Menu flips left/up near the frame edge; Duplicate adds a copy, Rename edits, Trash removes, others show a toast.

## Use it for
- File-management or DAM product tutorial
- 'Right-click and duplicate' how-to step in a software tutorial
- Marketing for an asset-library app
- Short explainer about organizing project files

## Avoid when
- Not for generic screens - the window is fixed to a file-manager scene
- If the menu items need to match a real app's labels exactly

## Pairs with
- SFX: right-click thump, tiny pop as the menu blooms, soft hover ticks per item, click confirm, quick 'paste' swish when the copy appears.
- Looks: cursor-drag-drop, cursor-marquee-select, press-ripple
