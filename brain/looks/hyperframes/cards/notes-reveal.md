---
slug: notes-reveal
name: Notes Reveal
category: Showcases / -
kind: block
install: npx hyperframes add notes-reveal
duration_s: 24.9
aspect: 9:16 1080x1920
tech: [gsap]
mood: [personal, casual, handmade, storytelling]
energy: medium
pace: medium
tags: [notes-app, typing, caret, keyboard, handwritten, checklist, vertical, story]
---
## Look
A bright iOS-notes style screen with a bold black title ('Things nobody told me about video.'), a yellow checkmark button, and a pale grey keyboard. Lines of the note are typed letter by letter with a yellow caret, scrolling upward on soft settle curves. After about 20 s it cuts to a hand-lettered paper card on beige: marker headline 'THE POWER OF ONE FILE' with underline and circled word, a green video tile, and a ticked checklist (WRITE HTML, RENDER IN 4K, SHIP TODAY). White and yellow to warm beige with maroon marker ink.

## How it's built
- DOM + GSAP at 1080x1920, ~24.9 s; fonts Courier Prime and Permanent Marker.
- 20 variables: titleL1/L2, noteLine1..N, card headline and checklist items, brand assets.
- Caret rides each character; the page scroll uses measured settle curves per line.
- Hard cut to the handwritten card is the intended reveal.

## Use it for
- 'My confession / what I wish I knew' story Shorts told as a typed note.
- Personal brand intro: problem list typed, solution card revealed.
- Tips or lessons list with a satisfying payoff card.
- Newsletter or blog promo with a 'ticked' checklist ending.

## Avoid when
- Short formats under ~10 s, it needs time to type.
- Anything requiring a wide frame.

## Pairs with
- SFX: keyboard key clicks per character, soft caret/scroll swishes between lines, paper slap or marker scribble on the card cut, light tick sounds as checklist items tick.
- Looks: typed-prompt, message-thread-reveal, notification-cascade
