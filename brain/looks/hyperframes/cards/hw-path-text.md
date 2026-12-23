---
slug: hw-path-text
name: Text Along a Path
category: Text & captions / Typography & Text
kind: block
install: npx hyperframes add hw-path-text
duration_s: 6
aspect: 16:9 1920x1080
tech: [gsap]
mood: [handwritten, organic, dreamy, personal, soft]
energy: low
pace: slow
tags: [handwriting, text-on-path, svg-path, caveat, per-character, journey, curve, script, title]
---
## Look
A thin dotted SVG curve on a near-black (#17171b-ish) field with white Caveat handwriting flowing along it: 'come on this wild journey with me...' appears character by character from left to right, following the curve's rise and fall, then sits still. The faint path stays visible as a guide.

## How it's built
- DOM + SVG textPath + GSAP, 6 s, 1920x1080 block; per-character reveal along the path.
- The path is the only geometry input: replace the SVG path d attribute to reshape the line.
- Font Caveat (Google Fonts); text colour white on #f4f2ec-ish palette per the registry.
- No declared variables, edit text and path in the HTML.
- Gotcha: very long strings overflow the path length and clip.

## Use it for
- Cursive tagline curving across a travel or lifestyle B-roll.
- Personal or emotional caption in a vlog intro.
- Lyric or quote line following a road or horizon shape.
- Whimsical subtitle under a map or route animation.

## Avoid when
- Serious corporate or tech content.
- Fast-cut edits; the write-on is slow and needs about 2-3 s.

## Pairs with
- SFX: Soft pen-on-paper scratch or shimmer sweep as letters appear; Gentle ambient pad; Light chime at the final ellipsis.
- Looks: hw-title, hw-write-title
