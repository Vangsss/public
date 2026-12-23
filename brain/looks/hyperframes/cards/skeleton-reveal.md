---
slug: skeleton-reveal
name: Skeleton Reveal
category: Motion & effects / Motion Primitives
kind: component
install: npx hyperframes add skeleton-reveal
duration_s: n/a
aspect: fits host
tech: []
mood: [clean, product, calm]
energy: low
pace: medium
tags: [skeleton, loading, shimmer, placeholder, reveal, content, ui, crossfade]
---
## Look
A grey shimmering skeleton bar on a light page pulses, then cross-fades into a white card reading "Jane Cooper / jane@example.com" with a soft shadow. After the swap it rests.

## How it's built
- DOM/CSS: skeleton shimmer then crossfade to real content.
- Variables: `name` (Jane Cooper), `detail` (jane@example.com), `tone` (light).
- No assets.
- No fixed duration.

## Use it for
- "Loading to loaded" beat in an app demo.
- Show a fast product vs slow competitor contrast.
- Profile reveal after a login in a tutorial.
- Pre-roll of a data-load for a dashboard scene.

## Avoid when
- Content-heavy scenes; the sample is a single row.

## Pairs with
- SFX: Quiet shimmer swish while loading, soft pop on reveal.
- Looks: icon-swap, text-state-swap
