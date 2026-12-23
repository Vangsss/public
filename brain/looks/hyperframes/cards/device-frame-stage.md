---
slug: device-frame-stage
name: Device Frame Stage
category: Motion & effects / Effects
kind: component
install: npx hyperframes add device-frame-stage
duration_s: 5.0
aspect: 16:9 1920x1080
tech: [gsap]
mood: [product, premium, calm, dark]
energy: low
pace: slow
tags: [phone, mockup, device, tablet, app-demo, float, stage, prop]
---
## Look
A dark navy-to-black gradient stage with a slim black phone body rising from the bottom onto a faint rounded platform at the right of the frame, settling and then idling with a tiny float. In the contact sheet the screen is empty dark and the phone sits cropped at the edge, because the sheet shows the default with no slotted UI. Muted graphite and midnight blue.

## How it's built
- DOM + GSAP sub-composition; frame serves the screen - no spin, glare sweep or lens tour.
- Variables: device phone|tablet, cutout none|(punch-hole/notch), body graphite (other finishes).
- Screen is a slot for arbitrary reconstructed UI; rises onto stage as one rigid prop, settles, then holds an idle float; 5.0s at 1920x1080.
- The sheet frames look unusual (tall tiles with white space) - treat the default as a blank prop and test with your own UI.

## Use it for
- Showing an app on a phone in a product or app-store promo
- Vertical-app demo where the UI needs a physical context
- Social ads placing UI in a hand-less phone prop
- Tutorial intro for mobile apps

## Avoid when
- Stylised or playful brands wanting colourful 3D tilting phones
- When the UI inside must be large - the phone is small in frame

## Pairs with
- SFX: soft whoosh and lift as it rises, a gentle thud as it settles, subtle UI blip when the screen content appears.
- Looks: parallax-device-dive, touch-indicator, camera-rig-depth-stack
