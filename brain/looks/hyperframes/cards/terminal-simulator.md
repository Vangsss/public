---
slug: terminal-simulator
name: Terminal Simulator
category: Code / Code Animations
kind: component
install: npx hyperframes add terminal-simulator
duration_s: n/a
aspect: fits host
tech: []
mood: [techy, clean, minimal, product]
energy: low
pace: slow
tags: [terminal, cli, dev-tool, window, mockup, command, light-theme, component]
---
## Look
A rounded dark-navy window with traffic-light dots floats on an off-white page with a soft drop shadow. A file list (index.html, style.css, timeline.js) sits left; skeleton grey bars stand in for code on the right; a green '$ hyperframes render --skill=terminal-simulator' command appears along the bottom. In the sheet the window appears, then the command line shows and the layout mostly holds with a slight position shift - it is a calm, mostly static mockup.

## How it's built
- Plain HTML/CSS component - paste markup and CSS into a composition and drive from your own paused GSAP timeline; no tech listed in the index.
- Fixed 760px wide card with its own fonts (ui-monospace); no variables declared.
- The 'code' is placeholder bars, so the visual story is just the command line; real log streaming needs you to add the timeline tweens.
- Gotcha: on its own it barely animates - treat it as a prop, not a finished scene.

## Use it for
- Product-demo b-roll for a CLI tool where you only need a believable terminal prop
- Background window behind a voiceover explaining 'run this command'
- Thumbnail/cover frame mock for a dev tutorial
- Scaffold to build a custom log-streaming scene on

## Avoid when
- You need real, readable code or output - bars are placeholders
- You want visible motion as the point of the shot

## Pairs with
- SFX: single soft key-press ticks when the command line appears, a small confirm blip at the end; light room-tone bed.
- Looks: code-typing, code-snippet-apple-terminal-pro, agent-cursor
