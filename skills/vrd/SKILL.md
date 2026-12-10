---
name: vrd
description: Draw a VRD (Visual Requirements Doc), a one-page, pictures-first replacement for a PRD. It shows real screen mockups for every platform in story order, in the app's own look, and ties each screen to its changes and tickets, counting the changes no ticket covers. Use when asked for a VRD, a storyboard, a visual spec or a visual PRD; to plan, review or explain a feature with pictures; or to update an existing VRD.
license: MIT
metadata:
  version: "0.1.0"
---

# VRD: Visual Requirements Doc

Show, Don't Spec. A VRD is one self-contained HTML page per feature:

- a hero: a headline, a small flow diagram and 3 chips;
- **the storyboard**: real screens in story order, with a tab per platform. A click opens a screen large, with its changes, tickets and notes;
- a Done / Next / Later ticket board that shows "N missing" per ticket;
- decision tiles and open questions that fold.

The template is [templates/VRD.html](templates/VRD.html). Its four script blocks:

| Block | Holds | Changes |
| --- | --- | --- |
| `THEME` | the app's look | once per project |
| `KIT` | statuses, frames, app helpers | never |
| `FEATURE` | the feature's data and mocks | per feature |
| `RENDER` | the code that draws the page | never |

The worked example in FEATURE (Fernway, "Plant sitter") is made up. Replace it.

## Rules

- **Pictures first.** Any text over one short line goes into the pop-up (`see`, `behind`, `facts`) or a fold. Captions, chips, tiles and change lines stay short.
- **Read the code for every screen the feature touches, on every platform**: web, iOS, Android, and any other client. Not only the one you know best. Draw today's screen, then mark the change.
- **A needed change that no ticket lists gets status `gap`.** The board counts them per ticket as "N missing". Name the ticket it belongs to.
- **One VRD per feature.** Update it. Never make a second document for the same feature.
- Only the screens wear the app's look. The page around them stays neutral.
- Mock data is made up. No real customer names, emails, tokens or secrets.

## Step 1: the app's look (once per project)

If the project already has `docs/vrd/theme.js`, use it and go to step 2. Otherwise read the design system and write that file.

1. Find the tokens. Look in:
   - Web: CSS custom properties (`:root`, `.dark`), Tailwind v4 `@theme` blocks, `tailwind.config.*`, shadcn `components.json` and the `globals.css` it names.
   - iOS: `*.xcassets/**/*.colorset/Contents.json` (light and dark), SwiftUI `Color`, `Font` and theme files.
   - Android: `res/values/colors.xml`, `res/values-night/`, `themes.xml`, Compose `Color.kt`, `Theme.kt`, `Type.kt`.
   - Token files: `tokens.json`, `*.tokens.json`, Style Dictionary or Figma token exports.
2. Fill THEME. Copy the block from the template and set:

   | Key | Take it from |
   | --- | --- |
   | `color.light`, `color.dark` | `bg` page background · `card` card fill · `surface` muted fill (grouped lists, chips) · `text` · `muted` secondary text · `line` borders · `primary` brand or accent · `onPrimary` text on primary · `ok`, `warn`, `bad` status colors |
   | `font` | `family` the font stack · `url` a stylesheet link, only for a web font · `heading` the heading weight |
   | `radius` | `control` inputs · `button` buttons · `card` cards, in px |
   | `space` | the base spacing unit, in px (Tailwind: 4) |
   | `app` | `name`, and `mark`: 1 or 2 letters for the app icon |
   | `nav` | the real items: `web` sidebar, `ios` tab bar, `android` bottom bar |
   | `web`, `ios`, `android` | only what differs on that platform, like `{radius:{button:999}}` |
   | `source` | one line: the files the values came from |

   The app has no dark mode: leave `dark` out, and the screens stay light. A key has no value: leave it out, and KIT uses the neutral look.
3. Copy the look of the app's own components. Read its real button, card, list row, input, nav bar and tab bar. Put their shape (height, padding, weight, border, shadow, letter case) into `THEME.css`, scoped to `.ours` so other companies' pages stay neutral: `.ours .a-btn{min-height:44px;font-weight:700}`. Change markup only where CSS cannot: `THEME.ui.btn=(t,kind,o)=>…` replaces that helper. Plain HTML and CSS, no framework.
4. No design system at all: keep the template's neutral values. Set only `app`, `nav` and `source`.
5. Save the block as `docs/vrd/theme.js` (or next to the project's other specs). Every VRD of the project carries this same block, so they all look alike. After theme.js changes, copy it into every VRD:
   `node <this skill's folder>/scripts/apply-theme.mjs docs/vrd/theme.js docs/vrd/*.html`

[examples/fernway](../../examples/fernway) in this skill's repository shows a small design system and the theme.js read from it.

## Step 2: read the feature

- The brief, spec, decisions and open questions, where they exist.
- The tickets: ids, titles, status. Find the tracker's link pattern.
- The code of every screen the feature touches, per platform. Note what exists today, what changes, and which changes no ticket lists.

## Step 3: fill FEATURE

Copy the template to `docs/vrd/<feature-slug>.html`. Put theme.js into its THEME block (the script above does it). Replace only the FEATURE block and the feature-only helpers at its top. Keep KIT and RENDER as they are.

| Field | Holds |
| --- | --- |
| `title` | the browser tab title |
| `kicker` | one line above the headline: epic link, status date |
| `headline`, `lede` | one sentence each |
| `chips` | 3 short facts |
| `diagram` | `nodes:[{av,label,value,note,k}]`, left to right; `k`: `person`, `other`, `app`; `ext:true` for another company. Optional `branch:{from,…}` hangs below node `from`. |
| `platforms` | `[{id,name,external}]`. Tabs follow this order. `external:true` is another company's page: it gets no tab. |
| `chapters` | `[{name}]`, the story's chapters |
| `steps` | see below, in chapter order |
| `decisions` | `[[topic, decision, why]]`; the why shows on hover |
| `later` | ideas with no ticket yet |
| `ticketBase` | the link pattern: `{id}` is the ticket id, `{n}` its digits. Linear `https://linear.app/<team>/issue/{id}` · Jira `https://<site>.atlassian.net/browse/{id}` · GitHub `https://github.com/<owner>/<repo>/issues/{n}` with ids like `#42` |
| `tickets` | `[{phase, items:[{id,title,short,status,label}]}]`; status `done`, `progress`, `todo` or `later` |
| `questions` | `[[question, where it stands, who]]` |
| `sources` | the footer line |

A step: `{ch, title, main, see, behind:[…], facts:[[label,value]], factsNote, q, qWho, v:{<platform>:{who, chg:[[change, status, [ticket ids]]], mock:()=>html}}}`. `main` is the platform the Whole flow tab shows. `see` is one or two sentences, `behind` folds under "How it works", `q` is an open question shown on the screen.

Change statuses: `built`, `part`, `todo`, `gap` (needed, but no ticket lists it), `same` (no work), `later`.

KIT helpers for mocks. They are globals: never declare these names again in FEATURE.

- Frames: `web(where, html, {nav})` a desktop window (`nav`: the active sidebar item), `web(url, html, {phone:true})` a phone browser, `ios(html, {tab})`, `android(html, {tab})`, `ext(where, html, {phone})` another company's page.
- App parts: `nav(title, back)`, `btn(text, kind, {wide})` with kind `primary`, `secondary`, `ghost` or `danger`, `hot(text, kind)` the next tap (drawn with a ring), `btns(…)`, `card(html)`, `list(rows, head)`, `row(left, right, {lead, sub})`, `field(label, value)`, `badge(text, tone)` with tone `ok`, `warn`, `bad` or `primary`, `push(title, text)`, `toast(text)`, `seg(items, on)`, `photo(emoji, caption)`, `avatar(text)`, `check(on)`, `bubble(text, mine)`, `dialog(title, text, …buttons)`, `heading`, `text`, `note`.
- Reviewer's note on a screen: `anno(head, text)`.

One `hot` per screen. Each step in the Whole flow should continue from the last tap.

## Step 4: check

Open the page in a browser. It must show no red "data problems" bar and no console errors. Click each tab, a screen, Next, and a link like `#ios/3` (it opens screen 3 on the iOS tab). Check that the "N missing" counts match the `gap` lines. Then share the page where the team reviews: the PR, the ticket, or a hosted page.
