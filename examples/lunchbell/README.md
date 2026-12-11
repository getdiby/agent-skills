# Lunchbell: the demo app

Lunchbell is a made-up food delivery app. It has a web site, an iOS app, an Android app, and a tablet app for restaurants. It is here to show what VRD reads and what it draws. Only the files a VRD reads are here, so it does not build.

**The feature:** Group order. One person orders lunch for the whole team, and pays once.

## What goes in

| Files | What the agent takes from them |
| --- | --- |
| [app/globals.css](app/globals.css), [components/ui/](components/ui), [AccentColor](ios/Lunchbell/Assets.xcassets/AccentColor.colorset/Contents.json), [colors.xml](android/app/src/main/res/values/colors.xml), [Theme.kt](android/app/src/main/java/example/lunchbell/ui/theme/Theme.kt) | The look: colors, font, corners, the button and card shape |
| [app/r/\[slug\]/page.tsx](app/r/[slug]/page.tsx) | Web today: the restaurant page |
| [RestaurantView.swift](ios/Lunchbell/Restaurant/RestaurantView.swift), [GroupOrderSetupView.swift](ios/Lunchbell/GroupOrder/GroupOrderSetupView.swift), [CheckoutView.swift](ios/Lunchbell/Checkout/CheckoutView.swift) | iOS today: the group order card is built, setup and checkout are partly built |
| [RestaurantScreen.kt](android/app/src/main/java/example/lunchbell/restaurant/RestaurantScreen.kt) | Android today: the restaurant page, no group order yet |
| [partners/app/orders/\[id\]/page.tsx](partners/app/orders/[id]/page.tsx) | The restaurant tablet today: one order, no names |
| [CartStore.swift](ios/Lunchbell/Cart/CartStore.swift), [OrdersView.swift](ios/Lunchbell/Orders/OrdersView.swift), the promo code in [CheckoutView.swift](ios/Lunchbell/Checkout/CheckoutView.swift) | Features the app has today that the group order touches |
| [docs/specs/group-order.md](docs/specs/group-order.md) | The problem, scope, decisions, tickets and open questions |

## What comes out

| File | What it is |
| --- | --- |
| [docs/vrd/theme.js](docs/vrd/theme.js) | Lunchbell's look, read once. Every VRD of the project uses it. |
| [docs/vrd/group-order.html](docs/vrd/group-order.html) | The VRD, with tickets. [Open it live](https://getdiby.github.io/agent-skills/examples/lunchbell/docs/vrd/group-order.html). |
| [stages/group-order-before-tickets.html](stages/group-order-before-tickets.html) | The same VRD on day one, before there were tickets. [Open it live](https://getdiby.github.io/agent-skills/examples/lunchbell/stages/group-order-before-tickets.html). |

In a real project there is one VRD per feature, and you update it. The example keeps the early version so you can compare the two.

The agent ran these commands, then wrote the FEATURE block from the files above:

```bash
node skills/vrd/scripts/vrd.mjs new examples/lunchbell/docs/vrd/group-order.html --theme examples/lunchbell/docs/vrd/theme.js
node skills/vrd/scripts/vrd.mjs check examples/lunchbell/docs/vrd/group-order.html --theme examples/lunchbell/docs/vrd/theme.js
```

The template's worked example is this same feature, so the template is this page in the neutral look.

## Where the code and the page meet

- `RestaurantView.swift` has the group order card, so step 1 on iOS says **Built**.
- `RestaurantScreen.kt` has no card, so Android says **To build** (LB-25).
- The web restaurant page stays as it is in v1, so step 1 on the web says **Stays as today**.
- `GroupOrderSetupView.swift` has the deadline picker but no cap, so step 2 says **Built** for one change and **To build** for the other.
- `CheckoutView.swift` shows one line for the group, so "Checkout reads the group cart" is **Partly built**.
- The tablet page lists dishes with no names. Each bag needs a name label, and LB-26 does not say so. Step 8 says **Missing from ticket**, and the LB-26 card says "1 missing".
- `CartStore.swift` keeps one cart per person, so the group order overlaps with **the cart**: Mia may already have food in hers.
- `CheckoutView.swift` takes one promo code, so it overlaps with **promo codes**: whose code counts?
- `OrdersView.swift` has **Order again** on every past order. Nobody decided what it does on a group order, so that overlap is an open question.
- `theme.js` gives Android round buttons and iOS and the web 12 px corners, because Material 3 buttons are round by default.
