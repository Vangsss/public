---
slug: ai-answer-rank
name: AI Answer Rank
category: Blocks / -
kind: block
install: npx hyperframes add ai-answer-rank
duration_s: 9.0
aspect: 1:1 1080x1080
tech: [gsap]
mood: [clean, modern, saas, explanatory]
energy: medium
pace: medium
tags: [chat, ai, ranking, list, ui, brand, seo, square]
---
## Look
Square, light-grey frame holding a white chat card. A user prompt types in ('What's the best CRM for a small team?'), three dots pulse, then an assistant answer lists three numbered brand rows with grey initials tiles. The 'Your brand' row slides into slot 1, others step down, and it lands with a green outline, soft green fill and a checkmark.

## How it's built
- Pure DOM + GSAP (power3.out, back.out(1.6) for the pop). Typing and list stagger are timeline tweens.
- Variables: prompt, lead='Here are the top picks:', rowA/rowB/rowC, brand='Your brand', brandRank=1, accent=#16a34a.
- 1080x1080 square, 9 s.
- One accent colour only; keep brand names short.

## Use it for
- Pitch for AI search / answer-engine optimisation services
- Social post (square feed) showing a brand getting recommended by an AI
- SaaS marketing video explaining rankings or recommendations
- Case-study clip: before/after mention in an AI answer

## Avoid when
- Videos where the chat UI would look like a real competitor's product
- Landscape-only timelines without reframing

## Pairs with
- SFX: keyboard typing ticks during the prompt (~0.3-1.5 s), soft thinking pulse/blip, UI swipe whoosh on the re-rank, success chime on the check.
- Looks: pairs with mk-progress-stat and mk-specs-list for stat follow-ups.
