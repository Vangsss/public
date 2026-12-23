---
slug: streaming-text
name: Streaming Text
category: Motion & effects / Motion Primitives
kind: component
install: npx hyperframes add streaming-text
duration_s: n/a
aspect: fits host
tech: []
mood: [techy, modern, conversational]
energy: low
pace: medium
tags: [streaming, ai-answer, llm, chat, token, text-reveal, phone, assistant]
---
## Look
A white phone mock on a dark green stage shows a user bubble ("how do I turn my HTML into real video?") and an AI reply that streams in word by word in uneven bursts, each word starting grey and inking to black. A mono caption beside the phone describes the rhythm.

## How it's built
- GSAP with a measured token rhythm: 29 gaps, ~0.27 s grey-to-ink ramp per word, bursts of two together then a pause.
- Variables: `size` (27), `tone` (dark-on-light).
- Phone frame and caption are demo chrome; words are the editable content.
- No fixed duration.

## Use it for
- AI assistant answering a question in an AI-tool review.
- "ChatGPT said..." bit in a skit or explainer.
- Product demo of an LLM feature.
- Hook showing a prompt and instant answer.

## Avoid when
- Where a classic typewriter feel is wanted; use typewriter.

## Pairs with
- SFX: Soft keyboard ticks for typing, faint streaming blips for bursts.
- Looks: ai-chat-reveal, typing-indicator
