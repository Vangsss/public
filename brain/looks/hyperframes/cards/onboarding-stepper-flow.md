---
slug: onboarding-stepper-flow
name: Onboarding Stepper Flow
category: Motion & effects / Effects
kind: component
install: npx hyperframes add onboarding-stepper-flow
duration_s: n/a
aspect: fits host
tech: []
mood: [clean, product, friendly, light]
energy: low
pace: medium
tags: [stepper, onboarding, steps, wizard, card, continue-button, progress, saas]
---
## Look
A near-white page with a row of numbered step circles (1, 2 black, 3 outline) that pop in, then a white rounded card slides up beneath with 'STEP 2 OF 3 / Choose your visual style / Pick a direction so the agent can generate matching motion primitives.' and a black 'Continue' button. After the entrance the card shifts side to side to show the next-action layout, then rests. Black, white and soft grey.

## How it's built
- Plain HTML/CSS component driven by a paused GSAP timeline (composed flow, no tech tag, no variables).
- Edit the step count, copy and button label in the markup.
- Milestone rail + active step card + next-action button are one block; duration n/a (~3s in preview).
- Neutral palette (#18181b, #ffffff, #71717a, #e4e4e7).

## Use it for
- Onboarding/setup walkthrough in an app explainer
- 'Step 2 of 3' moment in a tutorial
- Product demo showing a wizard flow
- Template to build multi-step flow screens

## Avoid when
- Non-UI storytelling
- Strong brand colours without recolouring

## Pairs with
- SFX: soft pop as steps appear, whoosh as the card slides in, button press click, light chime on progress.
- Looks: settings-toggle-flow, signup-flow, press-ripple
