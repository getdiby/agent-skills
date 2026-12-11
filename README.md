# VRD: Visual Requirements Doc

**Show, Don't Spec.**

Don't write a PRD. Draw a VRD.

![The top of a VRD: a headline, a TL;DR with a status line, and a small flow diagram](docs/hero.png)

A VRD is one HTML page per feature. The team reviews pictures, not paragraphs. Anyone should get it in 3 minutes.

**[See the live example →](https://getdiby.github.io/agent-skills/examples/lunchbell/docs/vrd/group-order.html)**

- **A TL;DR first.** Why, what, in scope, not now: one line each. The page adds a status line by itself: what is built, what is missing, how many questions are open.
- **Watch the flow.** A player shows one screen at a time, with a short note beside it, and steps on by itself.
- **The storyboard.** Real screen mockups for every platform, in story order, with a tab per platform.
- **Each person's journey.** Pick a role, like the host or a guest, and see only that person's screens.
- **Overlaps with what you have.** The features your app has today that this one touches, each with the plan or the open question.
- **Your app's look.** The screens copy your design system: colors, font, radius, buttons, nav bars.
- **A board of the work, one click away.** Done, Next, Later, in a pop-up, so the page stays short. Before there are tickets, it lists the changes from the screens: what is built or already there, and what needs work.
- **Gaps counted, once there are tickets.** Each change links to its ticket. A change that no ticket lists turns red, and the board counts them: "3 missing".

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
2. It reads the brief and the code of every screen the feature touches, on every platform. It reads the tickets too, if there are any.
3. It writes `docs/vrd/<feature>.html`. Ask again later to update the same page: one VRD per feature.

**Vision first, tickets later.** A VRD needs no tickets. Draw it early, so the team agrees on the idea: the TL;DR, the flow and the screens carry it. When the team plans the build, ask the agent to add the tickets. It reads them from your tracker (if it can reach it), a spec or text you paste, and writes them into the page as a snapshot. Then each change links to its ticket, and the board counts the gaps.

## Example: Group order in Lunchbell

[examples/lunchbell](examples/lunchbell) is a small made-up food delivery app: a web site, an iOS app, an Android app, and a tablet app for restaurants. The feature: one person orders lunch for the whole team, and pays once.

**What goes in:**

| From the app | Becomes |
| --- | --- |
| `globals.css`, the button and card, the iOS and Android colors | The look of every screen in the VRD |
| Today's screens: `RestaurantView.swift`, `GroupOrderSetupView.swift`, `CheckoutView.swift`, `RestaurantScreen.kt`, the web and tablet pages | "Built", "Partly built" and "Stays as today" on each screen |
| The spec: problem, scope, decisions, tickets, questions | The TL;DR, the ticket board, the decision tiles, the questions |
| Features the app has today: `CartStore.swift`, `OrdersView.swift`, the promo code in `CheckoutView.swift` | The overlaps: the cart, promo codes, Order again |

**What comes out:** [the group order VRD](https://getdiby.github.io/agent-skills/examples/lunchbell/docs/vrd/group-order.html), live in your browser. The file is [group-order.html](examples/lunchbell/docs/vrd/group-order.html).

**How to read it**, top to bottom:

1. **TL;DR.** The feature in 4 lines. The status line says: 2 of 28 changes built, 4 missing from tickets, 3 overlaps with what we have, 3 open questions.
2. **Watch the flow.** 12 steps, from "Mia starts a group order" to "Who owes what", then two "What if" steps.
3. **Who and where.** Pick a person to see their journey: the host (Mia, 7 screens), the guests (6) or the restaurant (1). The tabs pick a platform: Whole flow, Web, iOS, Android, Restaurant tablet. The bar under each tab shows how much is built. The team chat is another company's app, so it gets no tab.

![The guests' journey: 6 screens, from the link in the team chat to the page that says the order closed](docs/journey.png)

4. **Click a screen.** It opens large, with what changes, the status and the ticket.

![A screen opened large: the restaurant tablet shows one order grouped by person, and a change that no ticket lists yet](docs/screen.png)

The red line in this screen is a gap: each bag needs a name label, and the LB-26 ticket does not say so. The ticket board counts it: "LB-26 · 1 missing".

5. **Overlaps with what we have.** The agent found 3 features the app already has that this one touches. Each has the plan for v1, or an open question for the review.

![Three overlaps: the cart and promo codes have a plan; Order again has an open question](docs/overlaps.png)

6. **Decisions and open questions.** Small tiles and folds, not essays.
7. **Tickets.** Not on the page itself. The Tickets button opens the board: Done, Next, Later, each with its "N missing" count.

**The same VRD before tickets:** [open it live](https://getdiby.github.io/agent-skills/examples/lunchbell/stages/group-order-before-tickets.html), or read [the file](examples/lunchbell/stages/group-order-before-tickets.html). This is the page on day one, when the team only had to agree on the idea. Its Work board button lists the changes from the screens, by platform, instead of tickets. In a real project it is one file that you update. The example keeps both, so you can compare.

![The Work board before tickets: Done, Next and Later, with the changes from the screens grouped by platform](docs/work.png)

[examples/lunchbell/README.md](examples/lunchbell/README.md) shows which line of code made which status.

## Your design system

A VRD does not load your real components. It is one HTML file with no build step, so it cannot run React, SwiftUI or Compose code. It copies their look instead, one time per project:

1. The agent reads your design system: CSS variables, Tailwind `@theme`, shadcn `globals.css`, iOS color sets, Android `colors.xml` and `Theme.kt`, token files.
2. It saves the values in one file, `docs/vrd/theme.js`: colors for light and dark, the font, corner sizes, spacing, the app name and your real menu items.
3. It reads your real button, card, list row, input and tab bar, and copies their shape (height, padding, border, shadow) into CSS in the same file.
4. The kit's parts (`btn`, `card`, `row`, `list` and more) draw with these values. A button in the VRD gets your color, your font and your corners.

**What you get.** Screens that look like your app. They are close drawings, not exact copies. Only the screens wear your look: the page around them stays plain. Every VRD in the project uses the same `theme.js`, so all pages match. Lunchbell's [theme.js](examples/lunchbell/docs/vrd/theme.js) gives its screens the Manrope font, its orange, and round buttons on Android only.

**What it does not do.**

- It does not follow your design system when it changes. `theme.js` is a snapshot. After a design change, ask the agent to read the design system again and update `theme.js`, then run `sync` (below) to update every page.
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
| `examples/lunchbell/` | The demo app, its spec, its `theme.js`, its VRD, and the same VRD before tickets |
| `.claude-plugin/marketplace.json` | Lists each skill of this repo as its own Claude Code plugin |

## License

[MIT](LICENSE)
