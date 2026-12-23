---
slug: code-terminal-run
name: Code Terminal Run
category: Product Demo / -
kind: component
install: npx hyperframes add code-terminal-run
duration_s: 5
aspect: fits host
tech: [gsap]
mood: [dev, techy, focused]
energy: low
pace: medium
tags: [terminal, cli, code, command, typing, output, build, developer]
---
## Look
A dark navy terminal panel with traffic-dot chrome types a command ("run build src/app") behind a caret, executes after a beat, then prints lines one at a time: "resolving 128 modules", "bundling src/app", and a green "ok 128 modules in 412 ms", before a fresh prompt appears.

## How it's built
- GSAP deterministic typing behind an integer-cycle caret; one output line per cue.
- Variables: `prompt_glyph` ($), `cadence` (human), `cues`, `accent`, `exit`.
- Command and output lines are edited in source.
- 5 s.

## Use it for
- Dev tutorial or CLI demo.
- "One command" claim in a tool ad.
- Build/deploy success moment.
- Hacker-style intro background.

## Avoid when
- Non-technical audiences.

## Pairs with
- SFX: Keyboard typing, enter press, soft digital blips per output line, success chime.
- Looks: typewriter, notification-stack
