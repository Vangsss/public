---
slug: typewriter
name: Typewriter
category: Motion & effects / Motion Primitives
kind: component
install: npx hyperframes add typewriter
duration_s: n/a
aspect: fits host
tech: []
mood: [techy, dev, minimal]
energy: low
pace: medium
tags: [typewriter, terminal, command, caret, text-reveal, monospace, cli, typing]
---
## Look
On an off-white page a bold monospace line "hyperframes add typewriter" types out character by character from a blinking line caret and then keeps blinking. Black on white, no decoration.

## How it's built
- Characters revealed by a deterministic timeline with a seek-safe blinking caret.
- Variables: `text`, `tone` (ink), `caret` (line).
- No assets; monospace font.
- No fixed duration.

## Use it for
- Show a command or URL being typed in a dev tutorial.
- Typed hook line for a story video.
- Search-box or prompt typing beat.
- Captioning a "confession" line.

## Avoid when
- Natural AI-like streaming; use streaming-text.

## Pairs with
- SFX: Mechanical keyboard or typewriter clacks per character with a bell at the end.
- Looks: code-terminal-run, notes-typing
