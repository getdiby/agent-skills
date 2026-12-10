# VRD: Visual Requirements Doc

**Show, Don't Spec.**

Don't write a PRD. Draw a VRD.

![The storyboard of a VRD: every screen of a feature in story order, in the app's own look, with a tab per platform](docs/screenshot.png)

A VRD is one HTML page per feature. The team reviews pictures, not paragraphs.

- **The storyboard.** Real screen mockups for every platform, in story order, with a tab per platform.
- **Your app's look.** The screens use your own design system: colors, font, radius, buttons, nav bars.
- **Every screen tied to its tickets.** Click a screen to see what changes, its status and its ticket.
- **Gaps counted.** A change the screens need that no ticket lists turns red. The ticket board counts them: "3 missing".
- **Decisions and open questions** as small tiles and folds, not essays.

It is an [Agent Skill](https://agentskills.io). Your coding agent reads your code and your design system, then draws the page. One file, no build step, no framework: open it in any browser.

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
/vrd plant sitter
```

Installed as a Claude Code plugin, the command is `/vrd:vrd`. The first time, the agent reads your design system and saves it as `docs/vrd/theme.js`, so every VRD looks like your app. Each VRD lands in `docs/vrd/<feature>.html`. Ask again to update the same page: one VRD per feature.

## Inside

| Path | What |
| --- | --- |
| `skills/vrd/SKILL.md` | The steps and rules the agent follows |
| `skills/vrd/templates/VRD.html` | The page: THEME, KIT, FEATURE and RENDER blocks, with a made-up worked example |
| `skills/vrd/scripts/apply-theme.mjs` | Copies `theme.js` into every VRD of a project |
| `examples/fernway/` | A small made-up design system and the `theme.js` read from it |
| `.claude-plugin/marketplace.json` | Lists each skill of this repo as its own Claude Code plugin |

## License

[MIT](LICENSE)
