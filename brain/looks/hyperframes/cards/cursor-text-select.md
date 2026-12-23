---
slug: cursor-text-select
name: Text Select Cursor
category: Cursors / -
kind: component
install: npx hyperframes add cursor-text-select
duration_s: 4.2
aspect: fits host
tech: []
mood: [editorial, clean, product, calm]
energy: low
pace: medium
tags: [text-selection, i-beam, toolbar, bold, document, cursor, editor, how-to]
---
## Look
A white document card ('Spring release notes', a short paragraph) on light grey. An arrow glides in and morphs into an I-beam, drags a pale-blue selection across 'approve the final cut' character by character, a dark format toolbar (B, I, link, comment) fades up above it, the pointer turns back into an arrow and clicks Bold, and the phrase turns bold. The cursor drifts off. Soft, typographic, blue accent.

## How it's built
- DOM sub-composition; draws its own document card in #root.
- Variables: title, text, phrase (must appear in text or middle words are used), accent selection tint/active Bold.
- Envelope 4.2s: glide 0-0.5, drag 0.65-1.6, release 1.65, toolbar 1.75, click Bold 2.7, drift aside 3.4.
- Cursor shape changes (arrow to I-beam and back) are built in.

## Use it for
- Document-editor or writing-tool tutorial
- Showing 'highlight and format' in a productivity explainer
- Pull-quote emphasis: bold a key phrase in a script demo
- AI writing assistant promos

## Avoid when
- You need multi-paragraph docs - the card is small
- Time-pressed hooks, the sequence needs about 4s

## Pairs with
- SFX: I-beam hover tick, soft drag-select rustle, toolbar pop, bold click thunk, subtle keyboard-shortcut chirp.
- Looks: cursor-annotate, cursor-glyph-trail, hw-underline
