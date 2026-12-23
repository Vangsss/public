---
slug: ai-chat-reveal
name: AI Chat Reveal
category: Showcases / -
kind: block
install: npx hyperframes add ai-chat-reveal
duration_s: 19.3
aspect: 9:16 1080x1920
tech: [gsap]
mood: [modern, clean, techy, promotional]
energy: medium
pace: medium
tags: [ai-chat, phone, keyboard, streaming, chatbot, end-card, vertical, showcase]
---
## Look
A bright white mobile chat screen (9:16, iOS status bar) with a user bubble typed on a rising grey keyboard, a thinking dot, then an assistant reply streaming in word by word in uneven bursts with a bulleted list. After about 16 s it hard-cuts to a dark charcoal end card with a green gradient video tile, big white headline, subline and a mint pill CTA with spaced-out domain. Clean grey-white UI to dark and mint branding.

## How it's built
- DOM + GSAP, 1080x1920, 19.3 s; typing, streaming and the end card are all timeline-driven.
- 13 variables: botName, userMessage (~40 chars), answer1-3, bullet1-3, ecHeadline ('|' breaks line), ecSub, ecCta, ecFooter, brandLogo (SVG).
- Streaming uses a measured token rhythm with pauses; asset: assets/hyperframes-logo-white.svg.
- Gotcha: botName must be the host product name, not the promoted brand.

## Use it for
- TikTok/Reels/Shorts ad showing an AI answering a question about your product.
- 'Ask the AI' hook followed by branded CTA card.
- App or SaaS explainer in vertical format.
- Social proof style clip showing your brand recommended by an assistant.

## Avoid when
- 16:9 outputs; it is natively vertical and phone-shaped.
- Anywhere a fake chat UI could mislead viewers into thinking it is a real AI endorsement.

## Pairs with
- SFX: keyboard key taps while typing, send whoosh/pop, soft tick/blip per streamed word burst, rising sting and tap on the end-card CTA.
- Looks: chatgpt-exchange, claude-exchange, typed-prompt
