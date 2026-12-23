---
slug: typed-prompt
name: Typed Prompt
category: Product Demo / -
kind: component
install: npx hyperframes add typed-prompt
duration_s: 4.0
aspect: fits host
tech: [gsap]
mood: [clean, techy, calm, minimal]
energy: low
pace: medium
tags: [typing, prompt, terminal, caret, ai, cli, text-reveal, search-box]
---
## Look
A pale grey-white card with a soft drop shadow holds a single prompt line: a violet '>' glyph and text typing out ('Summarize the Q3 revenue report') followed by a lilac block caret that blinks. Text arrives in chunks like human typing rather than a steady stream. Very bright, minimal, black text on near-white with purple accent.

## How it's built
- DOM + GSAP; text revealed by chunked cadence with a deterministic caret blink, optional backspace-and-retype of the final word.
- Variables: text, prompt_glyph ('>'), cadence ('human'), caret ('blink'), correction (blank), cues (blank).
- Mono font via CSS variable with system fallbacks; 4 s default.
- No assets.

## Use it for
- AI tool or prompt-based product demo opener: type the prompt, then cut to the result.
- Search-bar beat in a how-to or SEO video.
- Terminal or command being entered in a coding tutorial.
- Kinetic hook where the first line of the script is typed on screen.

## Avoid when
- Long paragraphs; the single-line box and size are not meant for body text.
- Dark-themed edits unless recoloured.

## Pairs with
- SFX: individual soft keyboard clicks synced to chunks, a tiny backspace tick on the correction, a send/enter 'bloop' at the end.
- Looks: ai-chat-reveal, state-chip-rail, chatgpt-exchange
