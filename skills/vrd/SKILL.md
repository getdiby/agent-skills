---
name: vrd
description: Draw a VRD (Visual Requirements Doc), a one-page, pictures-first replacement for a PRD. It shows real screen mockups for every platform in story order, in the app's own look. It shows each person's journey and the features the app already has that the new one overlaps with. Tickets are optional: once they exist, it ties each change to its ticket and counts the changes no ticket covers. Use when asked for a VRD, a storyboard, a visual spec or a visual PRD; to plan, review or explain a feature with pictures; or to update an existing VRD.
license: MIT
metadata:
  version: "0.4.0"
---

# VRD: Visual Requirements Doc

Show, Don't Spec. A VRD is one self-contained HTML page per feature. Anyone should get it in 3 minutes:

- a hero: a headline, a **TL;DR** and a small flow diagram. The TL;DR has 4 short lines (why, what, in scope, not now) and a status line that the page counts by itself;
- **Watch the flow**: a player that shows one screen at a time, with a short note beside it, and steps on by itself;
- **the storyboard**: real screens in story order, with a tab per platform and a **Who** filter per role, so each person's journey shows alone. A click opens a screen large, with its changes, tickets and notes;
- **overlaps**: the features the app has today that this one touches, each with the plan or an open question;
- a Done / Next / Later board, behind a button in the hero, so the page stays short. With no tickets, it lists the screens' changes; with tickets, it shows the tickets and "N missing" per ticket;
- decision tiles and open questions that fold.

The template is [templates/VRD.html](templates/VRD.html). Its four script blocks:

| Block | Holds | Changes |
| --- | --- | --- |
| `THEME` | the app's look | once per project |
| `KIT` | statuses, frames, app helpers, the data check | never |
| `FEATURE` | the feature's data and mocks | per feature |
| `RENDER` | the code that draws the page | never |

The worked example in FEATURE (Lunchbell, "Group order") is made up. Replace it. The [Lunchbell example](https://github.com/getdiby/agent-skills/tree/main/examples/lunchbell) holds the small app it was drawn from, and the result.

[scripts/vrd.mjs](scripts/vrd.mjs) keeps every VRD on the same page, in every project. It needs Node 18 or newer. `<skill>` is the folder of this SKILL.md.

| Command | Does |
| --- | --- |
| `node <skill>/scripts/vrd.mjs new docs/vrd/<slug>.html --theme docs/vrd/theme.js` | copies the template to a new page, with the project's THEME |
| `node <skill>/scripts/vrd.mjs sync docs/vrd/*.html --theme docs/vrd/theme.js` | rebuilds pages on the current template; keeps each page's FEATURE and `<title>`. Skip it while the project has no pages. |
| `node <skill>/scripts/vrd.mjs check docs/vrd/*.html --theme docs/vrd/theme.js` | runs the page's data check and every mock in Node; fails if the frame or THEME drifted |

## Rules

- **Pictures first.** Any text over one short line goes into the pop-up (`see`, `behind`, `facts`) or a fold. Captions, TL;DR lines, tiles and change lines stay short.
- **Read the code for every screen the feature touches, on every platform**: web, iOS, Android, and any other client. Not only the one you know best. Draw each screen as it will look after the change, on today's real layout. The change lines say what is new; `anno()` marks it on the screen where that helps.
- **Vision first, tickets later.** A VRD needs no tickets. Draw it early, so the team agrees on the idea. Add tickets when the team plans the build. Until then, use `todo` with no ticket ids, and leave `ticketBase` and `tickets` empty: the board lists the screens' changes instead.
- **With tickets, a needed change that no ticket lists gets status `gap`.** Give it the ticket it belongs to. The board counts them per ticket as "N missing".
- **Find the overlaps.** While you read the code, look for features the app already has that this one touches: the same screen, the same data (a cart, an order, a profile), the same button or entry point, the same notifications, the same word for something else. List each in `overlaps`, with the plan or an open question. Each one must point to code you read; never make one up.
- **Name the roles.** When more than one kind of person acts in the flow (a host and a guest, a buyer and a seller, an admin and a member), list them in `roles` and give every view its `role`. Each role's views become that person's journey.
- **One VRD per feature.** Update it. Never make a second document for the same feature.
- **Same page in every project.** Change only THEME, FEATURE and the `<title>` and description in `<head>`. Never edit the CSS, KIT or RENDER of a page: change the template in the skill, then run `sync`.
- **Text fields are HTML.** `<i>` and `<code>` work. Wrap text copied from code or a tracker in `esc()`, so `<DishRow>` shows and does not vanish: `` `Reuse ${esc("<DishRow>")} on the cart` ``. Ticket ids, titles and labels are escaped for you.
- Only the screens wear the app's look. The page around them stays neutral.
- Mock data is made up. No real customer names, emails, tokens or secrets.

## Step 1: the app's look (once per project)

If the project already has `docs/vrd/theme.js`, use it and go to step 2. Otherwise read the design system and write that file.

1. Find the tokens. Look in:
   - Web: CSS custom properties (`:root`, `.dark`), Tailwind v4 `@theme` blocks, `tailwind.config.*`, shadcn `components.json` and the `globals.css` it names.
   - iOS: `*.xcassets/**/*.colorset/Contents.json` (light and dark), SwiftUI `Color`, `Font` and theme files.
   - Android: `res/values/colors.xml`, `res/values-night/`, `themes.xml`, Compose `Color.kt`, `Theme.kt`, `Type.kt`.
   - Token files: `tokens.json`, `*.tokens.json`, Style Dictionary or Figma token exports.
2. Convert every color to `#RRGGBB`:
   - Android writes `#AARRGGBB`: drop the first 2 digits. `#FF2F7D4F` is `#2F7D4F`. CSS reads 8 digits as `#RRGGBBAA`, so a copied value turns into another color.
   - An iOS color set gives each channel as `0x2F`, as 0–255, or as 0–1. Multiply 0–1 values by 255.
3. Fill THEME. Copy the block from the template and set:

   | Key | Take it from |
   | --- | --- |
   | `color.light`, `color.dark` | `bg` page background · `card` card fill · `surface` muted fill (grouped lists, chips) · `text` · `muted` secondary text · `line` borders · `primary` brand or accent · `onPrimary` text on primary · `ok`, `warn`, `bad` status colors |
   | `font` | `family` the font stack · `url` a stylesheet link for a web font (the page then loads it from the web; leave it empty to stay offline) · `heading` the heading weight |
   | `radius` | `control` inputs · `button` buttons · `card` cards, in px |
   | `space` | the base spacing unit, in px (Tailwind: 4) |
   | `app` | `name`, and `mark`: 1 or 2 letters for the app icon |
   | `nav` | the real items: `web` sidebar, `ios` tab bar, `android` bottom bar |
   | `web`, `ios`, `android` | only what differs on that platform, like `{radius:{button:999}}` |
   | `source` | one line, no full stop: the files the values came from |

   The app has no dark mode: leave `dark` out, and the screens stay light. A key has no value: leave it out, and KIT uses the neutral look.
4. Copy the look of the app's own components. Read its real button, card, list row, input, nav bar and tab bar. Put their shape (height, padding, weight, border, shadow, letter case) into `THEME.css`, scoped to `.ours` so other companies' pages stay neutral: `.ours .a-btn{min-height:44px;font-weight:700}`. Change markup only where CSS cannot: `THEME.ui.btn=(t,kind,o)=>…` replaces that helper. A replaced `btn` must keep `o.wide`. Plain HTML and CSS, no framework.
5. No design system at all: keep the template's neutral values. Set only `app`, `nav` and `source`.
6. Save the block as `docs/vrd/theme.js` (or next to the project's other specs). It must be plain script, `const THEME={…};`, not a module. Every VRD of the project carries this same block, so they all look alike. After theme.js changes, run `sync` with `--theme`.

The [Lunchbell example](https://github.com/getdiby/agent-skills/tree/main/examples/lunchbell) shows a small design system and the theme.js read from it.

## Step 2: read the feature

- The brief, spec, decisions and open questions, where they exist.
- The tickets, if there are any: ids, titles, status, and the tracker's link pattern. Read them from the tracker (a connector, or `gh` for GitHub issues), a spec, or text the user pasted. They are a snapshot: update the VRD when they change.
- The code of every screen the feature touches, per platform. Note what exists today, what changes, and which changes no ticket lists.
- The code of the features the app has today that this one meets: the same data, screens, buttons, notifications or names. These become `overlaps`.

## Step 3: fill FEATURE

Make the page with `new` (see the table above). Replace the whole FEATURE block, with the feature-only helpers at its top. Set `<title>` and the description in `<head>`. Keep everything else as it is.

| Field | Holds |
| --- | --- |
| `title` | the browser tab title |
| `kicker` | one line above the headline: epic link, status date |
| `headline` | one sentence: what the user gets |
| `tldr` | `{why, what, scope, out}`, one short line each: the problem, what we build, what is in scope, what is not now. The page adds the status line itself. |
| `diagram` | `alt`: one sentence that says what the picture shows. `nodes:[{av,label,value,note,k}]`, left to right; `k`: `person`, `other`, `app`; `ext:true` for another company. Optional `branch:{from,…}` hangs below node `from`. |
| `platforms` | `[{id,name,external}]`. Tabs follow this order. `external:true` is another company's page: it gets no tab. |
| `roles` | `[{id, name, who}]`: the kinds of people who act, like `{id:"guest", name:"Guests", who:"Leo, Priya"}`. Two or more give the page a Who filter. An `id` must not be a platform id, `all` or `tickets`. Leave `roles` out when one kind of person does everything. |
| `chapters` | `[{name}]`, the story's chapters |
| `steps` | see below, in chapter order |
| `overlaps` | `[{feature, steps, what, plan}]`, or `ask` and `who` in place of `plan` for an open question. `feature`: the existing feature · `what`: one line on where they meet · `steps`: the step numbers where it shows, counted from 1 |
| `decisions` | `[[topic, decision, why]]`; the why shows on hover |
| `later` | ideas with no ticket yet |
| `ticketBase` | empty until there are tickets. The link pattern: `{id}` is the ticket id, `{n}` its last number. Linear `https://linear.app/<team>/issue/{id}` · Jira `https://<site>.atlassian.net/browse/{id}` · GitHub `https://github.com/<owner>/<repo>/issues/{n}` with ids like `#42` |
| `tickets` | empty until there are tickets. `[{phase, items:[{id,title,short,status,label}]}]`. `phase` only groups them in the data; the board sorts by status. `status`: `done`, `progress`, `todo` or `later`. `label` shows on the card (like "In progress" or "After LB-24"), unless it is Done, Next or Later. `short` replaces a long title. |
| `questions` | `[[question, where it stands, who]]` |
| `sources` | the footer line |

A step: `{ch, title, main, see, behind:[…], facts:[[label,value]], factsNote, q, qWho, v:{<platform>:{who, role, chg:[[change, status, [ticket ids]]], mock:()=>html}}}`. `main` is the platform the Whole flow tab shows. `role` is a role id; with a role picked, the Whole flow shows that role's view of the step. `see` is one or two sentences, `behind` folds under "How it works", `q` is an open question shown on the screen.

Change statuses: `built`, `part`, `todo`, `gap` (needed, but no ticket lists it), `same` (no work), `later`.

KIT gives FEATURE these globals. Never declare these names again in FEATURE: `VRD`, `ST`, `RANK`, `LOOK`, `esc`, and every frame and helper below.

- Frames: `web(where, html, {nav})` a desktop window (`nav`: the active sidebar item), `web(url, html, {phone:true})` a phone browser, `ios(html, {tab})`, `android(html, {tab})`, `ext(where, html, {phone})` another company's page. Leave out `nav` or `tab` and the frame has no sidebar or tab bar. `items:[…]` replaces THEME's nav items for one screen, for a second web app or an admin area.
- App parts: `nav(title, back)`, `btn(text, kind, {wide})` with kind `primary`, `secondary`, `ghost` or `danger`, `hot(text, kind, {wide})` the next tap (drawn with a ring), `btns(…)`, `card(html)`, `list(rows, head)`, `row(left, right, {lead, sub})`, `field(label, value)`, `badge(text, tone)` with tone `ok`, `warn`, `bad` or `primary`, `push(title, text)`, `toast(text)`, `seg(items, on)`, `photo(emoji, caption)`, `avatar(text)`, `check(on)`, `bubble(text, mine)`, `dialog(title, text, …buttons)`, `heading`, `text`, `note`.
- Reviewer's note on a screen: `anno(head, text)`.
- `esc(text)`: makes copied text safe to show.

One `hot` per screen. Each step in the Whole flow should continue from the last tap.

## Step 4: check

1. Run `check` (see the table above). It must print OK for every page. It runs the same data check as the page, and every mock, so it needs no browser.
2. If you can open a browser: the page must show no red "data problems" bar and no console errors. Press Watch the flow and let it play two steps. Click each role, each tab, a screen, Next, the Tickets button, and links like `#ios/3` (screen 3 on the iOS tab) and `#all/guest/4` (screen 4 in the guests' journey).
3. Check that the TL;DR status line reads right. With tickets, check that the "N missing" counts match the `gap` lines.

Then share the page where the team reviews: the PR, the ticket, or a hosted page. It works in Chrome 123, Safari 17.5 and Firefox 126 or newer.
