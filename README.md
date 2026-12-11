# VRD: Visual Requirements Doc

**Show, Don't Spec.**

Don't write a PRD. Draw a VRD.

![The top of a VRD: a headline, a TL;DR, "Play the flow as" buttons for each person, and a small flow diagram](docs/hero.png)

A VRD is one HTML page per feature. The team reviews pictures, not paragraphs. Anyone should get it in 3 minutes.

**[See the live example →](https://getdiby.github.io/agent-skills/examples/lunchbell/docs/vrd/group-order.html)**

- **A TL;DR first.** Why, what, in scope, not now: one line each.
- **Play the flow as each person.** Pick a person, like a player in a game: the host, a guest, the restaurant. Play their journey one screen at a time, across every app they touch. At the end, a "journey done" card offers the next person.
- **The storyboard.** Real screen mockups for every platform, in story order, with a tab per platform and a filter per person.
- **Overlaps with what you have.** The features your app has today that this one touches, each with the plan or the open question.
- **Your app's look.** The screens copy your design system: colors, font, radius, buttons, nav bars.
- **All changes, one click away.** Every change from the screens, per platform, in a pop-up, so the page stays short.

It is an [Agent Skill](https://agentskills.io). Your coding agent reads your code and your design system, then draws the page. One file, no build step, no framework: open it in a current browser (Chrome 123, Safari 17.5, Firefox 126 or newer).

## Install

In Claude Code:

```
/plugin marketplace add getdiby/agent-skills
/plugin install vrd@getdiby
```

With any agent that reads Agent Skills:

```bash
npx skills add getdiby/agent-skills --skill vrd
```

Or copy `skills/vrd` into your agent's skills folder, for example `.claude/skills/vrd`.

## Use

```
/vrd group order
```

Installed as a Claude Code plugin, the command is `/vrd:vrd`. You can also just ask: "Draw a VRD for the group order feature."

1. The first time, the agent reads your design system and saves it as `docs/vrd/theme.js`.
2. It reads the brief and the code of every screen the feature touches, on every platform.
3. It writes `docs/vrd/<feature>.html`. Ask again later to update the same page: one VRD per feature.

**The idea, not the tickets.** A VRD sketches the idea, so the team agrees on it: the TL;DR, the journeys and the screens carry it. It has no tickets and no build status. Once the team agrees, the All changes list splits easily into tickets: ask the agent to file them in your tracker.

## Example: Group order in Lunchbell

[examples/lunchbell](examples/lunchbell) is a small made-up food delivery app: a web site, an iOS app, an Android app, and a tablet app for restaurants. The feature: one person orders lunch for the whole team, and pays once.

**What goes in:**

| From the app | Becomes |
| --- | --- |
| `globals.css`, the button and card, the iOS and Android colors | The look of every screen in the VRD |
| Today's screens: `RestaurantView.swift`, `GroupOrderSetupView.swift`, `CheckoutView.swift`, `RestaurantScreen.kt`, the web and tablet pages | Each screen, drawn on today's real layout, with what changes on it |
| The spec: problem, scope, decisions, questions | The TL;DR, the decision tiles, the questions |
| Features the app has today: `CartStore.swift`, `OrdersView.swift`, the promo code in `CheckoutView.swift` | The overlaps: the cart, promo codes, Order again |

**What comes out:** [the group order VRD](https://getdiby.github.io/agent-skills/examples/lunchbell/docs/vrd/group-order.html), live in your browser. The file is [group-order.html](examples/lunchbell/docs/vrd/group-order.html).

**How to read it**, top to bottom:

1. **The top.** One line says the product, the VRD's version, its author and the date: Lunchbell · v3 · Nora Lind · 11 Dec 2026. Then the TL;DR: the feature in 4 lines, why, what, in scope, not now.
2. **Play the flow as.** Pick a person: the whole flow (12 screens), the host (Mia, 7), the guests (6) or the restaurant (1). The guests' journey starts in the team chat, goes to the web page, and ends with "What if Leo goes over €15?". The bar on top shows how far you are.

![Playing the flow as the guests: screen 2 of 6, Leo opens the link on the web, with what changes beside it](docs/play.png)

3. **Journey done.** At the end of a journey, a card says who it was and offers the next person to play. The list on the right opens any screen of that journey again.

![The end of the guests' journey: "Journey done", then buttons to play the whole flow, the host or the restaurant next](docs/end.png)

4. **The storyboard.** Every screen, in story order. The tabs pick a platform: Whole flow, Web, iOS, Android, Restaurant tablet. The team chat is another company's app, so it gets no tab. Click a screen to open it large, with what changes on it.

![The storyboard: a tab per platform, then the screens in story order](docs/flow.png)
5. **Overlaps with what we have.** The agent found 3 features the app already has that this one touches. Each has the plan for v1, or an open question for the review.

![Three overlaps: the cart and promo codes have a plan; Order again has an open question](docs/overlaps.png)

6. **Decisions and open questions.** Small tiles and folds, not essays.
7. **All changes.** Not on the page itself. The All changes button opens it: every change from the screens, one column per platform, then the ideas for later. Click a line to open its screen.

![All changes: the changes from the screens, one column per platform, then Later](docs/changes.png)

[examples/lunchbell/README.md](examples/lunchbell/README.md) shows which line of code shaped which screen.

## Your design system

A VRD does not load your real components. It is one HTML file with no build step, so it cannot run React, SwiftUI or Compose code. It copies their look instead, one time per project:

1. The agent reads your design system, in the app or in a shared package: CSS variables, Tailwind `@theme`, shadcn `globals.css`, SCSS, theme objects (MUI, Chakra, Mantine, styled-components), iOS color sets, Android `colors.xml` and `Theme.kt`, Flutter and React Native themes, design-token files.
2. It saves the values in one file, `docs/vrd/theme.js`: colors for light and dark, the font, corner sizes, spacing, the app name and your real menu items. The file also lists the design files it came from.
3. It reads your real button, card, list row, input and tab bar, and copies their shape (height, padding, border, shadow) into CSS in the same file.
4. The kit's parts (`btn`, `card`, `row`, `list` and more) draw with these values. A button in the VRD gets your color, your font and your corners.

**What you get.** Screens that look like your app. They are close drawings, not exact copies. Only the screens wear your look: the page around them stays plain. Every VRD in the project uses the same `theme.js`, so all pages match. Lunchbell's [theme.js](examples/lunchbell/docs/vrd/theme.js) gives its screens the Manrope font, its orange, and round buttons on Android only.

**What it does not do.**

- It does not follow your design system live. `theme.js` is a copy. But `vrd.mjs` warns when one of the design files it came from changed after it, and the agent then reads the design system again. Pages made before keep the look of their day, until you run `sync` (below).
- It has no real icons or images. Mocks use emoji and simple shapes.
- A component the kit does not have, the agent draws with plain HTML.

## The same page in every app

Every VRD in every project is the same template. Only two blocks change: THEME (your app's look, once per project) and FEATURE (the feature's data). [scripts/vrd.mjs](skills/vrd/scripts/vrd.mjs) keeps it that way:

```bash
node skills/vrd/scripts/vrd.mjs new docs/vrd/group-order.html --theme docs/vrd/theme.js
node skills/vrd/scripts/vrd.mjs sync docs/vrd/*.html --theme docs/vrd/theme.js
node skills/vrd/scripts/vrd.mjs check docs/vrd/*.html --theme docs/vrd/theme.js
```

`new` makes a page, and `sync` moves old pages to the current template. `check` runs the page's own data check and every mock in Node, so an agent without a browser still finds a broken page. It also fails when a page drifted from the template.

## Inside

| Path | What |
| --- | --- |
| `skills/vrd/SKILL.md` | The steps and rules the agent follows |
| `skills/vrd/templates/VRD.html` | The page: THEME, KIT, FEATURE and RENDER blocks, with a worked example |
| `skills/vrd/scripts/vrd.mjs` | Makes, updates and checks VRD pages |
| `examples/lunchbell/` | The demo app, its spec, its `theme.js` and its VRD |
| `.claude-plugin/plugin.json` | The VRD plugin: its name, version, icon and skill |
| `.claude-plugin/marketplace.json` | The marketplace that lists the plugin, for `/plugin install` |

## License

[MIT](LICENSE)
