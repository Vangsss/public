---
slug: camera-scan-gate
name: Camera Scan Gate
category: Motion & effects / Camera
kind: component
install: npx hyperframes add camera-scan-gate
duration_s: 4.0
aspect: fits host
tech: [gsap]
mood: [techy, secure, futuristic, product]
energy: medium
pace: medium
tags: [scan, qr, viewfinder, verification, payment-approved, brackets, hud, mobile]
---
## Look
A dark navy stage with a pale rounded card holding a viewfinder: four cyan L-shaped corner brackets, a bright horizontal scan line sweeping down, then the brackets tighten onto the target, a circular pulse and cyan check flash, and a 'Payment approved' label appears. It settles on a small square with a check and text, with thin pulse rings fading outward. Cyan-on-navy, neon-clean.

## How it's built
- DOM + GSAP primitive; scan sweep, bracket lock, confirmation pulse then verified state.
- Variables: scanColor 'var(--brand)', targetLabel 'Verified' (sample shows 'Payment approved'), sweepSpeed 1.
- 4.0s; designed so the successful lock causes the next beat.
- Sits in a card; bring your own phone frame if needed.

## Use it for
- Fintech/identity/payment app promo (scan to pay, face ID, QR check-in)
- Security or verification explainer
- Demonstrating a 'recognition succeeded' step in a product flow
- Tech trailer with HUD scan motifs

## Avoid when
- Passive decoration or generic loading states (the docs say skip these)
- Warm lifestyle content

## Pairs with
- SFX: scanner beep sweeping with the line, locking servo click when brackets tighten, positive success chime on the check, soft pulse whoosh.
- Looks: device-frame-stage, touch-indicator, press-ripple
