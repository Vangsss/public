---
slug: frost-sequence-camera-orbit
name: Frost Sequence Camera Orbit
category: 3D / 3D motion
kind: block
install: npx hyperframes add frost-sequence-camera-orbit
duration_s: 22.5
aspect: 16:9 1920x1080
tech: []
mood: [cinematic, icy, premium, dramatic]
energy: high
pace: medium
tags: [logo, ice, shatter, 3d, brand, outro, particles, camera-orbit]
---
## Look
Black void. A white ice logo shatters into a cloud of crystalline fragments and a glittering dust burst, then reforms in a red-tinted glassy 3D type 'Hard to break.', dissolves, and reassembles as steel-blue ice type 'Easy to remember.' before breaking up again into a field of shards. Camera orbits slowly around everything; lighting is cold white-blue with warm red flecks.

## How it's built
- Long (22.5 s, 136 KB) pre-built render sequence driven by seek-safe frame state, with the tech list empty in the index, so treat it as a big baked/seekable scene.
- Variables: headline1='Hard to|break.', headline2='Easy to|remember.', logoUrl=assets/logo.svg, assemblyMode=hybrid, materialBaseColor=#ffffff, baseRoughness=0.31, materialTransmission=true, materialBacklight=0.27.
- Logo is an SVG you supply; '|' in headlines is a line break.
- Expensive to render; test frames before committing a full export.

## Use it for
- Brand reveal or sting for a product with a durability or security message
- Opening/closing logo hit for a premium YouTube channel
- Product launch teaser where the logo shatters into the tagline
- Trailer-style two-line statement card (problem line then solution line)

## Avoid when
- Quick social cuts; it needs ~20 s to play out
- Warm or friendly brands; the look is cold and aggressive

## Pairs with
- SFX: deep sub-boom and crystalline shatter on each break-up (~0.2 s, ~14 s, ~20 s), glass tinkle and high-frequency sparkle as fragments reassemble, riser into each headline, soft ice-cracking texture under the orbit.
- Looks: precedes logo-outro for a branded close; sits after liquid-metal or obsidian orb loops as a lead-in.
