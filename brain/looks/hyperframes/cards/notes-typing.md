---
slug: notes-typing
name: Notes Typing
category: Motion Scenes / -
kind: component
install: npx hyperframes add notes-typing
duration_s: 10
aspect: fits host
tech: [gsap]
mood: [intimate, confessional, relatable]
energy: low
pace: slow
tags: [notes-app, typing, confession, phone, text, storytelling, keystroke, caret]
---
## Look
A white phone notes screen on a dark green stage shows a bold title "Things nobody told me about video." then lines typed one by one ("my videos sucked / my tools cost $$$ / and re-edits never end.") on a human keystroke rhythm, the caret riding every landed character, with a yellow check badge up top.

## How it's built
- GSAP with a 30-gap keystroke table, 0.85 s breath between paragraphs, caret measured at mount.
- Variables: `title` (use | for line break), `lines` (list), `speed` (1).
- Phone and caption are demo chrome.
- 10 s; long, so set `speed` higher to shorten.

## Use it for
- Confessional or "notes app" story hook in a TikTok.
- Listing problems before presenting a solution.
- Relatable pain-point intro in an ad.
- Narration-synced list of lessons.

## Avoid when
- Corporate demos without a mobile look.

## Pairs with
- SFX: Phone keyboard clicks, soft pause room tone between lines, light ding on finish.
- Looks: typewriter, chat-thread
