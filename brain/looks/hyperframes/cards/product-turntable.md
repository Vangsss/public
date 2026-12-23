---
slug: product-turntable
name: Product Turntable
category: 3D / 3D objects
kind: block
install: npx hyperframes add product-turntable
duration_s: 6.0
aspect: 16:9 1920x1080
tech: [canvas, gsap, three, webgl]
mood: [clean, studio, friendly, commercial]
energy: low
pace: slow
tags: [product, turntable, can, 3d, glb, studio, loop, packshot]
---
## Look
Warm off-white seamless studio set with a round plinth. A shiny aluminium drink can with a yellow label ('YUZU', 'SPARKLING CITRUS', '355 ML') turns a full revolution; the label slides round and the metal catches highlights. A small grey caption sits bottom-left. It loops cleanly, so it reads as a calm product shot.

## How it's built
- three.js on canvas, GSAP seek-driven rotation; one full turn in 6 s so the render loops seamlessly (variable turns=1).
- Variables: model_url (drop in a GLB/glTF), product_name='YUZU', flavor, caption, label_color=#f2c230, ink_color=#1d2a24, background=#e8e4dc.
- Built-in drink can if no GLB; with a GLB the label variables do not apply.
- Font PT Caption.

## Use it for
- Packshot spin for a product ad or Amazon/Shopify listing video
- Merch reveal in a creator's channel (put your own GLB)
- Looping B-roll behind a voiceover on features
- End slate showing the physical product with price caption

## Avoid when
- Products without a clean 3D model
- Edits needing dramatic camera moves; it is a steady spin

## Pairs with
- SFX: subtle servo/turntable hum, soft whooshes on each face pass, gentle shimmer on the metal highlight, optional can-pop or fizz on the first frame.
- Looks: follows glass-hero; pairs with mk-progress-stat for a spec figure.
