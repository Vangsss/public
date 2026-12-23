---
slug: chatgpt-exchange
name: ChatGPT Exchange
category: Showcases / -
kind: block
install: npx hyperframes add chatgpt-exchange
duration_s: 14.9
aspect: 9:16 1080x1920
tech: [audio, gsap]
mood: [realistic, dark, phone, informative]
energy: medium
pace: medium
tags: [chatgpt, ai-chat, comparison-table, vertical, phone-ui, dark-mode, streaming, scroll]
---
## Look
A pixel-faithful dark iPhone chat UI (black background, grey keys, blue send button, 5G status bar). A prompt is typed key by key with the keyboard highlighting letters, sent, and an answer streams in; later a comparison table (Use case / Best tool / Why) assembles and the view scrolls through it with a fading top edge. Black, charcoal, white text, one blue accent.

## How it's built
- DOM + GSAP at 1080x1920, ~14.9 s, with an audio track; fonts ChatUI and Apple Color Emoji.
- 22 variables: prompt, intro1/intro2 (supports **bold**), table headers (Use case / Best tool / Why), row contents and badges, etc.
- Table rows assemble one by one; the thread then scrolls back to show the result.
- Gotcha: it imitates a real product UI; keep it generic if you need to avoid brand confusion.

## Use it for
- Short-form 'I asked AI...' product comparison or recommendation video.
- Affiliate or review hook where the AI ranks tools.
- Explainer that needs a table reveal in a phone frame.
- Creator ad inserting your product into an AI answer.

## Avoid when
- Landscape-only deliveries.
- Any use that could misrepresent what an AI actually said about a product.

## Pairs with
- SFX: phone keyboard taps while typing, send pop, soft per-chunk ticks while streaming, table row whoosh/pop and light scroll swish.
- Looks: claude-exchange, ai-chat-reveal, typed-prompt
