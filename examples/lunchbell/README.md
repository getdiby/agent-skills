# Lunchbell: the demo app

Lunchbell is a made-up food delivery app, and its people are made up too. It has a web site, an iOS app, an Android app, and a tablet app for restaurants. It is here to show what VRD reads and what it draws. Only the files a VRD reads are here, so it does not build.

**The feature:** Group order. One person orders lunch for the whole team, and pays once.

## What goes in

| Files | What the agent takes from them |
| --- | --- |
| [app/globals.css](app/globals.css), [components/ui/](components/ui), [AccentColor](ios/Lunchbell/Assets.xcassets/AccentColor.colorset/Contents.json), [colors.xml](android/app/src/main/res/values/colors.xml), [Theme.kt](android/app/src/main/java/example/lunchbell/ui/theme/Theme.kt) | The look: colors, font, corners, the button and card shape |
| [app/r/\[slug\]/page.tsx](app/r/[slug]/page.tsx) | Web today: the restaurant page |
| [RestaurantView.swift](ios/Lunchbell/Restaurant/RestaurantView.swift), [GroupOrderSetupView.swift](ios/Lunchbell/GroupOrder/GroupOrderSetupView.swift), [CheckoutView.swift](ios/Lunchbell/Checkout/CheckoutView.swift) | iOS today: the restaurant page with a group order card, the setup screen, checkout |
| [RestaurantScreen.kt](android/app/src/main/java/example/lunchbell/restaurant/RestaurantScreen.kt) | Android today: the restaurant page, no group order yet |
| [partners/app/orders/\[id\]/page.tsx](partners/app/orders/[id]/page.tsx) | The restaurant tablet today: one order, no names |
| [CartStore.swift](ios/Lunchbell/Cart/CartStore.swift), [OrdersView.swift](ios/Lunchbell/Orders/OrdersView.swift), the promo code in [CheckoutView.swift](ios/Lunchbell/Checkout/CheckoutView.swift) | Features the app has today that the group order touches |
| [docs/specs/group-order.md](docs/specs/group-order.md) | The problem, scope, decisions and open questions |

## What comes out

| File | What it is |
| --- | --- |
| [docs/vrd/theme.js](docs/vrd/theme.js) | Lunchbell's look, read once. Every VRD of the project uses it. |
| [docs/vrd/group-order.html](docs/vrd/group-order.html) | The VRD. [Open it live](https://getdiby.github.io/agent-skills/examples/lunchbell/docs/vrd/group-order.html). |

In a real project there is one VRD per feature, and you update it.

The agent ran these commands, then wrote the FEATURE block from the files above:

```bash
node skills/vrd/scripts/vrd.mjs new examples/lunchbell/docs/vrd/group-order.html --theme examples/lunchbell/docs/vrd/theme.js
node skills/vrd/scripts/vrd.mjs check examples/lunchbell/docs/vrd/group-order.html --theme examples/lunchbell/docs/vrd/theme.js
```

The template's worked example is this same feature, so the template is this page in the neutral look.

## Where the code and the page meet

- `RestaurantView.swift` has the group order card, so step 1 on iOS draws it on today's restaurant page.
- `RestaurantScreen.kt` has no card yet, so step 1 on Android adds the same card to today's page.
- The web restaurant page stays as it is in v1, so step 1 on the web has no change.
- `GroupOrderSetupView.swift` has the deadline picker, so step 2 draws it and adds the cap per person.
- `CheckoutView.swift` shows one total, so step 7 draws the group cart on today's checkout.
- The tablet page lists dishes with no names, so step 8 adds a name label for each bag.
- `CartStore.swift` keeps one cart per person, so the group order overlaps with **the cart**: Mia may already have food in hers.
- `CheckoutView.swift` takes one promo code, so it overlaps with **promo codes**: whose code counts?
- `OrdersView.swift` has **Order again** on every past order. Nobody decided what it does on a group order, so that overlap is an open question.
- `theme.js` gives Android round buttons and iOS and the web 12 px corners, because Material 3 buttons are round by default.
