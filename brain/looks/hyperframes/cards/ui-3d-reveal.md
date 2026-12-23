---
slug: ui-3d-reveal
name: 3D UI Reveal
category: Showcases / -
kind: block
install: npx hyperframes add ui-3d-reveal
duration_s: 13.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [premium, sleek, cinematic, techy]
energy: medium
pace: medium
tags: [3d-ui, perspective, figma, app-reveal, logo-sting, dark, tilt, showcase]
---
## Look
A near-black frame opens on a colourful Figma-style logo. The logo hands off to a full dark design-tool UI window that appears small, then tilts in perspective and swings across the frame, showing a light canvas with a 'Turn your ideas into production-ready video' card. It flies back out, the logo returns as an outline, and the tagline 'Nothing great is made alone.' types in below. Dark charcoal with red/orange/purple/blue/green logo colour.

## How it's built
- DOM + GSAP with CSS 3D transforms (perspective, rotateY/X); Inter font; 13 s at 1920x1080.
- No variables; edit logo, UI screenshot and tagline in the 99 KB source.
- Window tilt/zoom is a long eased camera-style move; text type-in at the end.
- Heavy source with embedded images.

## Use it for
- Product-launch teaser: logo, then app UI flying in 3D, ending on a tagline.
- Software review intro showing the app in a tilted hero shot.
- Design-tool or plugin promos.
- Keynote-style reveal for a SaaS demo.

## Avoid when
- Fast social cuts; the reveal takes ~13 s.
- Cases where trademark use of a third-party logo is not allowed (swap assets).

## Pairs with
- SFX: deep whoosh on the UI swing, soft cinematic riser and sub-boom as it settles, light UI clicks, gentle chime or typewriter ticks for the tagline.
- Looks: app-showcase, vfx-iphone-device, camera-dolly-zoom
