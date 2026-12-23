---
slug: vfx-anamorphic-flare
name: Anamorphic Streak Flare
category: Showcases / -
kind: block
install: npx hyperframes add vfx-anamorphic-flare
duration_s: 10.0
aspect: 16:9 1920x1080
tech: [canvas, gsap, webgl]
mood: [cinematic, dreamy, moody, premium]
energy: low
pace: slow
tags: [anamorphic, lens-flare, bokeh, light-streaks, webgl, cinema, blue-streak, overlay]
---
## Look
A very dark navy frame with a drifting field of tiny coloured light points (pink, blue, green, orange, white), each trailing a faint horizontal streak like a real anamorphic cinema lens. The streaks are subtle in the sampled frames, mostly blue-violet and teal; points slowly move and twinkle. Mood is night-time cinematic bokeh with no text.

## How it's built
- WebGL canvas pipeline: 0.3 high-pass threshold, 80 horizontal taps at quarter resolution, gain by samples/3; 10 s at 1920x1080.
- Variables: intensity (5), threshold (0.3), streakLength (1), tint (#7a8aff), bloomRadius (0), timeScale (0.5) and others.
- Black background baked in; use screen/add blend over footage or as a standalone backdrop.
- Requires WebGL at render time.

## Use it for
- Cinematic overlay on night-city or concert footage via screen blend.
- Atmospheric background behind a title or trailer card.
- Sci-fi or music-video intro texture.
- Adding a lens look to B-roll that lacks it.

## Avoid when
- Daylight or bright scenes; streaks vanish.
- Clean corporate edits.

## Pairs with
- SFX: airy shimmer or pad swell, faint high-frequency sparkle, a soft cinematic riser if used as a transition.
- Looks: rack-focus, gallery-tunnel, vfx-portal
