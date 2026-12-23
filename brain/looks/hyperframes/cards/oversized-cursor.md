---
slug: oversized-cursor
name: Oversized Cursor
category: Cursors / -
kind: component
install: npx hyperframes add oversized-cursor
duration_s: 2.6
aspect: fits host
tech: []
mood: [bold, product, clear, friendly]
energy: medium
pace: medium
tags: [big-cursor, look-here, click, comments, ui-demo, attention, pointer, highlight]
---
## Look
A white blog-editor window ('Offline mode, one year in', a post list sidebar, a Draft/Preview/Comments tab bar) on near-black. A macOS arrow at 3.5x normal size sweeps in, lands its tip on the Comments tab, which turns blue with a check, a comment bubble and yellow highlight appear in the text, and the oversized cursor settles just below and drifts off. Black/white arrow, blue accent.

## How it's built
- DOM sub-composition; part of the 'pointers' family (interaction profile).
- Variables: cursor_variant light|dark, target_x/y 55/55 (%), click_label 'Generate' (text on the target), exit none.
- Cursor is a big arrow that lands its tip on one control, clicks, settles below so the result stays visible, then exits.
- 2.6s envelope; useful as a causal click igniting a morph/typing run.

## Use it for
- Pointing at one key button in a software demo (very visible even on phones)
- Kick-off click that triggers the next scene in a promo
- 'Look here' guide in tutorials for mobile viewers
- Adding motion to otherwise static UI screenshots

## Avoid when
- Delicate UI where a giant cursor hides content
- Videos that already have a real screen-recorded cursor

## Pairs with
- SFX: single soft whoosh on entry, solid click thunk at the tip, small pop as the result appears, optional quick swish on exit.
- Looks: agent-cursor, dart-cursor, press-ripple
