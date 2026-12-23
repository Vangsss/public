---
slug: claude-exchange
name: Claude Exchange
category: Showcases / -
kind: block
install: npx hyperframes add claude-exchange
duration_s: 21.4
aspect: 9:16 1080x1920
tech: [audio, gsap]
mood: [warm, editorial, dark, thoughtful]
energy: medium
pace: slow
tags: [claude, ai-chat, reasoning, citations, vertical, phone-ui, serif, search-steps]
---
## Look
A dark warm-charcoal phone UI with a coral starburst logo and a serif greeting. The prompt is typed on a dark keyboard with an Opus model chip and a coral send button, the assistant shows 'Weighing accuracy against current market...' and '2 steps', then streams a long serif answer with a bolded name, inline citation chips and a bullet list that scrolls under a faded header. Charcoal, cream text, coral accent.

## How it's built
- DOM + GSAP at 1080x1920, ~21.4 s, audio track, fonts ClaudeSans and ClaudeSerif.
- 14 variables: prompt, thinking, lead, search, answer1..N, citations, etc.
- Sequence: typing, send, reasoning/search steps, streaming answer, scroll.
- Longest of the chat blocks; easy to trim by shortening answer text.

## Use it for
- Vertical explainer showing how an AI researched and recommended something.
- Product-placement style 'AI recommends' ad.
- Tutorial intro demonstrating a prompt and a deep answer.
- Thought-process section in a long Short with citations on screen.

## Avoid when
- Short cuts; it needs 15+ seconds to land.
- Wide formats.

## Pairs with
- SFX: soft keyboard taps, send whoosh, subtle thinking pulse/tick during reasoning, gentle stream ticks, light scroll swish.
- Looks: chatgpt-exchange, ai-chat-reveal, typed-prompt
