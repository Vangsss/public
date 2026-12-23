---
slug: particle-text-dissolve
name: Particle Text Dissolve
category: Text & captions / Typography & Text
kind: component
install: npx hyperframes add particle-text-dissolve
duration_s: 4
aspect: fits host (component; preview shown 16:9)
tech: [canvas, gsap]
mood: [magical, techy, dreamy, glowing, dark]
energy: medium
pace: medium
tags: [particles, dissolve, assemble, canvas, text, reveal, violet, dust, glow]
---
## Look
Violet text on near-black builds from a drifting cloud of tiny particles that sweeps left to right across the frame, leaving crisp letters ('Particles') in its wake; the opposite direction dissolves the text into the cloud. The sheet shows the swarm at the left, mid-word and finally clean text with a few stragglers.

## How it's built
- Canvas + GSAP, 4 s; per-particle targets are sampled once from the rendered text bitmap at mount, table-driven, zero per-particle tweens, one onUpdate draws everything.
- Variables: text ('Dissolve'), direction (in / out), density (low / med / high), accent (green / blue / violet), exit (none / fade / up).
- Seeded cloud, deterministic across renders.
- Higher density costs render time.

## Use it for
- Title or product name reveal in a tech or AI explainer.
- End card dissolving into particles at the close of a video.
- Transition-ish text moment between scenes.
- Reveal of a key stat or word in a cinematic trailer.

## Avoid when
- Light backgrounds unless recoloured.
- Long phrases; particles thin out and get illegible.

## Pairs with
- SFX: Airy shimmer or granular swell as particles gather; Soft chime/impact when letters resolve; Reverse swell for the out direction.
- Looks: scramble-reveal, text-shimmer
