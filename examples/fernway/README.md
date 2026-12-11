# Fernway: the demo app

Fernway is a made-up plant care app with a web app, an iOS app and an Android app. It is here to show what VRD reads and what it draws. Only the files a VRD reads are here, so it does not build.

**The feature:** Plant sitter. A friend waters your plants while you travel.

## What goes in

| Files | What the agent takes from them |
| --- | --- |
| [app/globals.css](app/globals.css), [components/ui/](components/ui), [AccentColor](ios/Fernway/Assets.xcassets/AccentColor.colorset/Contents.json), [colors.xml](android/app/src/main/res/values/colors.xml) | The look: colors, font, radius, the button and card shape |
| [app/home/page.tsx](app/home/page.tsx), [app/plants/\[slug\]/page.tsx](app/plants/[slug]/page.tsx) | Web today: Home and the plant page |
| [ios/Fernway/Home/HomeView.swift](ios/Fernway/Home/HomeView.swift), [ios/Fernway/Sitter/PickPlantsView.swift](ios/Fernway/Sitter/PickPlantsView.swift) | iOS today: the Going away card is built, picking plants is partly built |
| [android/…/home/HomeScreen.kt](android/app/src/main/java/example/fernway/home/HomeScreen.kt) | Android today: Home, no sitter card yet |
| [docs/specs/plant-sitter.md](docs/specs/plant-sitter.md) | The problem, scope, decisions, tickets and open questions |

## What comes out

| File | What it is |
| --- | --- |
| [docs/vrd/theme.js](docs/vrd/theme.js) | Fernway's look, read once. Every VRD of the project uses it. |
| [docs/vrd/plant-sitter.html](docs/vrd/plant-sitter.html) | The VRD. Open it in a browser. |

The agent ran these two commands, then wrote the FEATURE block from the files above:

```bash
node skills/vrd/scripts/vrd.mjs new examples/fernway/docs/vrd/plant-sitter.html --theme examples/fernway/docs/vrd/theme.js
node skills/vrd/scripts/vrd.mjs check examples/fernway/docs/vrd/plant-sitter.html --theme examples/fernway/docs/vrd/theme.js
```

The template's worked example is this same feature, so here the page is the template with Fernway's look.

## Where the code and the page meet

- The Going away card is in `HomeView.swift`, so step 1 on iOS says **Built**.
- `PickPlantsView.swift` has the plant list and dates, but no watering rhythm, so step 2 says **Partly built**.
- `HomeScreen.kt` has no card, so Android says **To build** (FERN-45).
- Android asks for contact access before it can fill a phone number. No ticket lists that, so step 3 on Android says **Missing from ticket**. It is one of the "3 missing" on the FERN-45 card.
