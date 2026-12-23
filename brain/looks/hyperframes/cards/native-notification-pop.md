---
slug: native-notification-pop
name: Native Notification Pop
category: Product Demo / -
kind: component
install: npx hyperframes add native-notification-pop
duration_s: 3
aspect: fits host
tech: [gsap]
mood: [realistic, premium, mobile]
energy: medium
pace: fast
tags: [notification, ios, macos, banner, spring, alert, system-ui, pop]
---
## Look
Over a dark scene with green and violet blurred glows and a skeleton card, a glassy iOS-style banner ("CONVEYOR - Export finished - reel-final.mov saved to Renders") drops in from the top-right on a soft spring, overshoots slightly, then holds with backdrop blur and a blue app dot.

## How it's built
- GSAP spring tuned to the system look, plus backdrop-filter blur.
- Variables: `title`, `body`, `app_label`, `os` (ios/macos), `at` (0.3 s).
- Drops over any scene; tuck-away only via `exit`.
- 3 s.

## Use it for
- "Export finished" notification in an editing/tool demo.
- Message/alert in a skit or story.
- Product notification feature highlight.
- Real-feel interrupt in a phone scene.

## Avoid when
- Brands that cannot use iOS or macOS look-alike UI.

## Pairs with
- SFX: iOS-style notification ping or haptic buzz on arrival.
- Looks: notification-stack, badge-pop
