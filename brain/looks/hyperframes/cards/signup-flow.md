---
slug: signup-flow
name: Signup Flow
category: Motion & effects / Effects
kind: component
install: npx hyperframes add signup-flow
duration_s: n/a
aspect: fits host
tech: []
mood: [clean, product, friendly, light]
energy: low
pace: medium
tags: [signup, form, login, create-account, google-sso, password, cta, saas]
---
## Look
A near-white page where a white rounded card pops up and fills with a 'Create account' form: a 'Continue with Google' outline button, an 'or' divider, an 'email@company.com' field, a 'Password' field and a black full-width 'Start building' button. After the entrance the card shifts side to side and settles. Black, white, grey; no accent colour.

## How it's built
- Plain HTML/CSS composed flow driven by a paused GSAP timeline (no tech tag, no variables).
- Edit the field text, headings and CTA in the markup.
- Palette neutral (#e4e4e7, #ffffff, #18181b, #a1a1aa); duration n/a (~3s in preview).
- Combine with a cursor primitive to click 'Start building'.

## Use it for
- Sign-up step in a SaaS/app promo
- Onboarding walkthrough start screen
- 'Just create an account' tutorial beat
- Template for login/checkout mockups

## Avoid when
- Anything needing visual drama
- Real brand UI fidelity

## Pairs with
- SFX: soft pop as the card appears, subtle key taps typing the email, button click, success chime after submit.
- Looks: onboarding-stepper-flow, input-feedback, press-ripple
