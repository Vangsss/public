---
slug: spotlight-card
name: Spotlight Card
category: Motion & effects / Effects
kind: component
install: npx hyperframes add spotlight-card
duration_s: n/a
aspect: fits host
tech: []
mood: [premium, dark, sleek, modern]
energy: low
pace: slow
tags: [spotlight, card, glow, border-light, hover, glass, cursor-light, feature-card]
---
## Look
A dark graphite rounded card (on an off-white page) holding a translucent frosted rectangle with 'Spotlight Card / A card with a scripted cursor spotlight and lit border.' A soft white spotlight blob glides around inside the card (top-left, then centre-right, then bottom-right), lighting the border as it passes, while the card gradually darkens toward black. Greys only, glassy, restrained.

## How it's built
- Plain HTML/CSS component driven from a paused GSAP timeline that scripts a fake cursor position feeding a radial-gradient spotlight and a lit border.
- No tech tag, no variables; edit text and colours (#18181b, #111827, #080b12).
- Duration n/a (~3s in preview).
- Spotlight positions are authored - change coordinates to guide the eye.

## Use it for
- Feature card with a premium glow in a landing-style promo
- Hero card or pricing card highlight
- Dark UI card showcase for a design/dev channel
- Background plate behind an animated title

## Avoid when
- Colourful or light themes unless restyled
- If you need legible long text - the spotlight shifts under it

## Pairs with
- SFX: soft airy shimmer following the light movement, faint electrical hum, quiet UI tick at the border light-up.
- Looks: drift-hold, mesh-gradient-bg, camera-rig-depth-stack
