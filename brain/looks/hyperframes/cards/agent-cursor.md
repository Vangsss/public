---
slug: agent-cursor
name: Agent Cursor
category: Cursors / -
kind: component
install: npx hyperframes add agent-cursor
duration_s: 4.8
aspect: fits host
tech: []
mood: [product, clean, modern, techy]
energy: medium
pace: medium
tags: [ai-agent, cursor, ui-demo, saas, label, click, settings, autonomous]
---
## Look
A white app window ('Workspace' sidebar, Projects list, then Settings with toggles) on a near-black field. A macOS arrow cursor carries a blue pill 'Agent | Reading the page' whose text changes per step; it glides to the Settings nav, then the Automatic backups toggle, clicks with a small ring, the toggle flips blue and the label ends on 'Done'. Blue (#0a84ff) accent on white and charcoal, smooth eased glides and gentle dwell.

## How it's built
- DOM + GSAP sub-composition (actor primitive); #root fills the host clip and draws its own demo window.
- Variables: agent_name 'Agent', steps 'Reading the page,Opening Settings,Turning on backups,Done', targets '25,47;76,30' (% of frame), accent '#0a84ff'.
- Envelope 4.8s: enter 0-0.95s, then 1.35s per target (type 0.35, move 0.5, dwell 0.2, click), exit in last 0.5s.
- Label flips to the left of the cursor tip on the right side of the frame.

## Use it for
- AI-agent product launch showing an agent clicking through a UI
- Explainer on 'computer use' or automation workflows
- Landing page hero video for an AI copilot
- Tutorial overlay: 'now the agent opens Settings'

## Avoid when
- The host UI must match your product - default window is a generic mock
- Slow-paced educational content, the labels flash by

## Pairs with
- SFX: soft mouse-click ticks on each target, quick keyboard patter as the label types, gentle two-tone success chime at 'Done'.
- Looks: oversized-cursor, press-ripple, ui-focus-zoom
