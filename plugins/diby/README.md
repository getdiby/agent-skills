# Diby plugin for Claude and ChatGPT

[Diby](https://diby.io) is a coaching platform for personal trainers and fitness coaches, and a training app for people who train on
their own. The Diby connector lets Claude or ChatGPT work in your Diby workspace. This plugin adds skills: they tell the assistant which
Diby tools to use, in which order, and to ask you before every change.

## Skills

| Skill | For | What it does |
| --- | --- | --- |
| `weekly-client-review` | Coaches | Finds the clients who need attention this week and drafts a message to each. Sends nothing until you say yes. |
| `program-builder` | Coaches | Builds a program of up to 8 weeks from a goal, level, days and equipment, and assigns it to a client. |
| `my-training-week` | My Training | Reviews your last training week and plans the next one. |
| `my-training-program` | My Training | Builds a program of up to 8 weeks for your own training and starts it. |

You need a Diby coach account, or Diby Plus for My Training.

## Install

In Claude Code:

```
/plugin marketplace add getdiby/agent-skills
/plugin install diby@getdiby
```

The plugin adds the Diby server, `https://mcp.diby.io`. Run `/mcp`, sign in with your Diby account and pick a workspace.

In Claude and in ChatGPT, connect the Diby connector too: installing the plugin does not connect it. Setup steps:
[diby.io/mcp](https://diby.io/mcp).

## Releases

This folder is the source for both stores.

- Claude reads `.claude-plugin/plugin.json`, `.mcp.json` and `skills/`.
- ChatGPT reads `plugin.json` (the listing and its review test cases), `mcp.json`, `assets/` and `skills/`. Build its ZIP here:

  ```bash
  zip -r -X ~/Downloads/diby-chatgpt-plugin.zip plugin.json mcp.json assets skills
  ```

- A release raises `version` in both `plugin.json` files and in the `diby` entry of `/.claude-plugin/marketplace.json`, then uploads the
  ZIP to the same ChatGPT plugin. ChatGPT runs one review at a time.
- The tools are not in the package: both stores read them from the live server, so a tool change needs no release.
