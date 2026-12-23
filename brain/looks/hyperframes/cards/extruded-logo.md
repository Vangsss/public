---
slug: extruded-logo
name: Extruded Logo
category: 3D / 3D objects
kind: block
install: npx hyperframes add extruded-logo
duration_s: 5.0
aspect: 16:9 1920x1080
tech: [canvas, gsap, three, webgl]
mood: [premium, glossy, bold, product]
energy: medium
pace: medium
tags: [logo, 3d, chrome, extruded, title, product-launch, bevel, reveal]
---
## Look
Dark charcoal stage with a soft spotlight pool; chunky 3D letters 'NOVA' flip up one by one with chrome bevels, tumbling in from the left, then the whole word swings so light sweeps over the edges, and settles into a bright silver readable hold. A small grey tagline 'Ships Thursday' fades in underneath.

## How it's built
- three.js on canvas with GSAP timeline (power2.out); letters are extruded geometry from the font, with a finish switch (chrome, gold, matte).
- Variables: text='NOVA', tagline='Ships Thursday', finish=chrome, rim_color=#fff4e6, background=#0c0d12.
- Font EL Inter; 5 s total, ~2 s for the flip-in and swing, remaining time for the hold.
- Works best with 3-6 characters.

## Use it for
- Product or brand name reveal in a launch teaser
- Channel intro/sting with the channel name in chrome
- Title card for a 'coming soon' or release-date announcement
- End-card hit with a tagline under the logo

## Avoid when
- Long names or sentences
- Flat or minimal brand systems; the chrome is very skeuomorphic

## Pairs with
- SFX: metallic clink or clack on each letter landing (~0.2-1 s), swoosh across bevels during swing (~2 s), low cinematic boom, soft shimmer on the tagline.
- Looks: pairs with glass-hero before it, or logo-outro after it.
