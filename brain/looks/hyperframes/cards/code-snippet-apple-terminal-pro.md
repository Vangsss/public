---
slug: code-snippet-apple-terminal-pro
name: Code Snippet - Apple Terminal Pro
category: Code / Code Snippets
kind: block
install: npx hyperframes add code-snippet-apple-terminal-pro
duration_s: 12.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [techy, hacker, dark, authentic]
energy: low
pace: medium
tags: [terminal, apple, shell, cli, black, green-cursor, typing, build-log]
---
## Look
A macOS-style Terminal window (grey title bar, traffic lights, 'bash - 80x24') sits in pure black with a faint lime-green glow beneath. A lime prompt 'user@Mac ~ %' types 'npm run build', the screen clears, then Vite-style build output (modules transformed, dist file sizes, 'built in 3.1s') lists in dim grey with a fresh prompt and blinking block cursor at the end. Very low-key, nearly monochrome.

## How it's built
- DOM + GSAP with per-character typing driven by timeline time; 12.0s at 1920x1080.
- Font is SF Mono with Menlo/Courier fallback; on non-Apple render machines fonts differ.
- Window is 1400x700 centered; the shell session script lives in the HTML so you edit the command/output lines directly.
- Radial #141414 to black background and a green box-shadow give the glow; no variables registered.

## Use it for
- Hacker/dev b-roll while narrating a deployment or build step
- Fake-terminal moment in a 'how I built this' YouTube video
- Intro bumper for a developer-tools channel
- Cutaway to show a command being run in a tutorial

## Avoid when
- Text is small on mobile crops and the palette is almost black - weak thumbnails
- You need a bright, friendly look

## Pairs with
- SFX: mechanical key clicks per typed character (quiet), Enter key thunk, short digital processing hum while build output prints, soft success chime at 'built'.
- Looks: code-typing, terminal-simulator, code-snippet-dark-2026
