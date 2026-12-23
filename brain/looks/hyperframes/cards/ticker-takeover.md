---
slug: ticker-takeover
name: Ticker Takeover
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add ticker-takeover
duration_s: 4.5
aspect: fits host (component; preview shown 16:9)
tech: [gsap]
mood: [techy, modern, slick, dark, punchy]
energy: high
pace: fast
tags: [ticker, word-roll, takeover, final-word, headline, options, accent-flash, slot, promo]
---
## Look
A violet mono ticker bar (labelled SIGNAL) rolls through candidate words on a dark card, accelerating and then decelerating until it locks on the final word ('launch') with an accent flash, then that word is promoted out of the bar into a full-frame violet headline that holds in the centre. The sheet shows the bar mid-roll with tiny text, then the big word.

## How it's built
- DOM + GSAP, 4.5 s: 3.15 s of ticker entrance, accelerating roll, decelerating lock and promotion, then hold; 0.45 s exit.
- Variables: options (comma list, default 'faster,smarter,together,everywhere'), final_word (default 'together'), accent (green / blue / violet).
- Palette #94a3b8 / #22c55e / #f8fafc / #172033 / #0b0c0e.
- final_word must match an item in options.

## Use it for
- Reveal of a name, product or answer after cycling candidates.
- Launch teaser: 'Introducing ... LAUNCH'.
- Quiz or poll result moment.
- Hook showing multiple options then picking the winner.

## Avoid when
- Slow calm pieces.
- Light backgrounds unless recoloured.

## Pairs with
- SFX: Rapid slot-machine ticks accelerating then slowing; Lock click/thunk on the final word; Impact boom as the word is promoted.
- Looks: kinetic-type-swap, split-flap-board
