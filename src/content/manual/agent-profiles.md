---
title: Agent Profiles
description: Named presets for launching agents (runtime, model, reasoning effort, execution mode, placement), with one-click launch, private environment variables, and separate accounts.
keywords: [profile, preset, launch agent, agents menu, model, effort, reasoning, yolo, unrestricted, dedicated home, account, environment variables, recommended profile, deepseek, base url]
related: [agent-states, workflows, cli, reference/agents]
sources:
  - docs/components/agent-profiles.md
  - docs/components/cli.md
---

A profile is a named way to start an agent: which CLI, which model, how hard it thinks, how much it may do without asking, and where its pane opens. Make a careful, high-effort *Reviewer* and a fast *Fixer* on the same runtime, and start either with one click.

![The toolbar Agents menu listing one launch row per agent profile, from Claude Code to Oh My Pi](/images/shots/agents-menu-list.webp "The Agents menu. One row per profile; the star marks the recommended one.")

## The profiles you already have

On first launch Prowl makes one plain profile for every agent CLI it finds on your login shell's `PATH`. They are ordinary profiles: rename, change or delete them. A deleted one does not come back.

A plain profile is exactly like typing the command yourself: same login, same skills, same history.

## Launch an agent

- **Toolbar → Agents.** The menu lists your profiles under **New agent in this worktree**, the recommended one first. The play button next to **Agents** launches the recommended one without opening the menu.
- **Command palette.** `⌘P` → **Launch Agent: *name***.
- **CLI.** `prowl create tab <worktree> --profile Reviewer`, or a split with `prowl create pane <pane> --direction right --profile Reviewer`. Add `--prompt -` to send a first task from stdin; see [the prowl CLI](/manual/cli/).

Every launch opens a **new** tab or split; Prowl never types into a shell you are using. A profile whose CLI seems missing shows a warning, but still launches: the check can be wrong.

**Recommended** is, in order: the repository's **Default Agent Profile** (in Repo Settings), the profile you last launched in that repository, then the first enabled profile in your list. Toolbar and palette launches start the agent with no prompt.

## Edit a profile

**Settings → Agents → Profiles**, then a profile. The editor shows only what that agent's CLI can actually do:

| Field | What it sets |
| --- | --- |
| **Agent** | The runtime. Changing it resets the fields below to that runtime's defaults. |
| **Icon** | An SF Symbol for menus and the palette. |
| **Model** | A model ID. Suggestions come from the agent's own model list where it caches one (Codex, Claude Code); any ID your account can use works. Blank means the CLI's default. |
| **Reasoning Effort** | For runtimes that have it. The suggestions follow the chosen model. |
| **Execution mode** | **Standard** (the agent asks before risky actions) or **Unrestricted** (it does not). Shown only where Prowl can map both honestly. |
| **Open In** | **New Tab** or **New Split**, with a **Split Direction** for a split. |
| **Extra Arguments** | Literal arguments appended to the command. |
| **Environment Variables** | See below. |
| **Use Dedicated Home** | See below. |

**Launch Preview** shows the exact command a launch runs.

> [!WARNING]
> Unrestricted, or a bypass flag such as `--dangerously-skip-permissions` in Extra Arguments, lets the agent run commands without asking. The editor marks it in red.

## Environment variables, kept out of sight

Add variables to a profile to point an agent at another endpoint, for example `OPENAI_BASE_URL` and `OPENAI_API_KEY` for a "Codex on another provider" profile. They apply to the launched agent only, never to the pane's shell, and their values never appear in the typed command, shell history or scrollback. They are stored in `~/.prowl/global.user.json`, readable only by you.

Names starting with `PROWL_`, `HOME`, and each runtime's home variable (such as `CLAUDE_CONFIG_DIR` or `CODEX_HOME`) are ignored; use a dedicated home for those.

## A separate account: dedicated home

For runtimes where Prowl can move the whole state folder, **Use Dedicated Home** gives the profile its own home in `~/.prowl/agent-profiles/<id>/`. That is a separate login and usage, and also separate skills, instructions (`CLAUDE.md`, `AGENTS.md`) and history. The first launch is the sign-in. Prowl never reads or copies your credentials; **Reveal Profile Files** opens the folder.

Claude Code (`CLAUDE_CONFIG_DIR`), Codex (`CODEX_HOME`), Gemini CLI, Copilot, Cline, Qoder, Qwen Code, Pi, Oh My Pi and TraeCode CLI support it. [Supported agents](/manual/reference/agents/) has the full table.

Removing a profile with a dedicated home asks whether to keep its folder or move it to the Trash.

## What a profile launch adds

For Claude Code, Codex, Copilot, Droid, Qoder, Pi, Oh My Pi and OpenCode, a profile launch also connects the agent's own hooks to Prowl, for that launch only. The agent then reports the end of a turn and its permission prompts directly, so its [state](/manual/agent-states/) is exact rather than read from the screen. Prowl writes nothing into your agent's configuration or your repository for this, and your own hooks keep working. If it cannot set this up safely, the agent still launches, with a one-time warning.

The profile's identity lasts as long as the agent it launched. Run `claude` by hand in the same pane later, and it uses your normal account and environment again.

## From the command line

```bash
prowl profiles list                       # every profile, and whether its CLI is installed
prowl profiles runtimes                   # what a profile of each runtime can set
prowl profiles add --runtime claude --name "Claude Reviewer" --model opus --reasoning-effort high
prowl profiles update <id> --base-revision <rev> --model sonnet
```

A profile that would run unrestricted is saved only with `--confirm-unrestricted`. See the [CLI reference](/manual/reference/cli/#profiles).
