---
slug: caret-swap
name: Caret Swap
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add caret-swap
duration_s: 3.33
aspect: fits host (component; preview shown 16:9)
tech: [gsap]
mood: [modern, editorial, clean, conversational, warm]
energy: medium
pace: medium
tags: [text-swap, typing, caret, gradient, replace, punchline, cursor, headline, quote]
---
## Look
Dark charcoal text on a warm cream (#faf6f1) background: a phrase ('Executing it?') is selected by an expanding pink-to-violet gradient caret block, which collapses to the left; the replacement ('That's where everyone quits') then types out letter by letter with a blinking gradient caret that stays at the end. Calm and conversational, like an on-screen edit of a sentence.

## How it's built
- DOM + GSAP, 3.33 s, custom font 'Caret Swap Geist' (needs to be loaded).
- Variables: from_text (default 'Executing it?'), to_text, font_size 72, font_weight 400, color #171717, caret_color #FF4DAA, caret_color_end #8A5CF6.
- Caret expands over the phrase, collapses left, then types; the caret keeps blinking after typing.
- Both phrases are one line, so long strings will overflow; shorten or lower font_size.

## Use it for
- Setup/punchline text in a talking-head video: ask the question, then replace with the real answer.
- 'Before/after' wording swaps in an explainer: 'Planning it' becomes 'Shipping it'.
- Hook on a TikTok where the first phrase is corrected on screen.
- Sponsor or CTA line change: 'Sign up' becomes 'Sign up free'.

## Avoid when
- Dark or video backgrounds without restyling; the defaults are made for cream.
- Multi-line text.

## Pairs with
- SFX: Soft mouse-click or select sound as the caret expands; Keyboard typing clicks during the new text; Faint whoosh on the collapse.
- Looks: strikethrough-replace, line-swap
