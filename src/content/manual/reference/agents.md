---
title: Supported Agents
nav: Supported agents
description: Every agent CLI Prowl recognizes, and what it can do with each one. Profile options, dedicated accounts, exact state reports and skill folders.
keywords: [supported agents, claude code, codex, gemini cli, cursor agent, cline, opencode, copilot, kimi, droid, amp, pi, oh my pi, qoder, qwen code, grok build, devin, antigravity, traecode, runtime, capability, osc 7501, hooks, dedicated home]
related: [agent-profiles, agent-states, for-agents]
sources:
  - docs/components/agent-profiles.md
  - docs/components/agent-detection.md
  - docs/components/cli.md
---

Prowl recognizes eighteen agent CLIs. Every one of them is detected in any pane, shows its [state](/manual/agent-states/), and can be launched from a [profile](/manual/agent-profiles/). What else Prowl can do depends on what each CLI offers.

## Profile options

| Agent | Command | Model | Reasoning effort | Standard / Unrestricted | Dedicated home |
| --- | --- | --- | --- | --- | --- |
| Claude Code | `claude` | ✓ | ✓ | ✓ | ✓ |
| Codex | `codex` | ✓ | ✓ | ✓ | ✓ |
| Gemini CLI | `gemini` | ✓ | | ✓ | ✓ |
| Cursor Agent | `cursor-agent` | ✓ | | ✓ | |
| Cline | `cline` | ✓ | ✓ | ✓ | ✓ |
| OpenCode | `opencode` | ✓ | ✓ | ✓ | |
| GitHub Copilot | `copilot` | ✓ | ✓ | ✓ | ✓ |
| Kimi Code | `kimi` | ✓ | | ✓ | |
| Factory Droid | `droid` | | | | |
| Amp | `amp` | | ✓ | | |
| Qoder CLI | `qodercli` | ✓ | ✓ | ✓ | ✓ |
| Qwen Code | `qwen` | ✓ | ✓ | ✓ | ✓ |
| Grok Build | `grok` | ✓ | ✓ | ✓ | |
| Pi | `pi` | ✓ | ✓ | | ✓ |
| Oh My Pi | `omp` | ✓ | ✓ | ✓ | ✓ |
| Devin | `devin` | ✓ | | ✓ | |
| Antigravity | `agy` | ✓ | ✓ | ✓ | |
| TraeCode CLI | `traecli` | ✓ | ✓ | ✓ | ✓ |

- **Standard / Unrestricted** appears only where Prowl can set both modes with the agent's own flags. Droid, Amp and Pi follow their own configuration; use Extra Arguments for anything else.
- **Dedicated home** gives a profile its own login, history and skills. Where it is missing, Prowl has not verified that the agent can move *all* of its state.
- **Amp** cannot start with a first task and stay interactive, so `--prompt` with an Amp profile fails without creating a pane.

## How exactly Prowl knows the state

Detection always works from the screen. On top of that, some agents tell Prowl directly:

| Agent | Reports its own state (OSC 7501) | Hooks on profile launch |
| --- | --- | --- |
| Claude Code | 2.1.295 and later | ✓ end of turn, permission prompts, questions |
| Codex | 0.163.0 and later | ✓ end of turn |
| GitHub Copilot | 1.0.107 and later | ✓ |
| Qoder CLI | ✓ | ✓ |
| Factory Droid | ✓ | ✓ |
| Pi | 1.1.0 and later | ✓ |
| Oh My Pi | 18.8.7 and later | ✓ |
| OpenCode | | ✓ |
| Qwen Code | 0.26.9 and later | |
| Amp, Antigravity, Devin, Grok Build | ✓ | |
| Gemini CLI, Cursor Agent, Cline, Kimi Code, TraeCode CLI | | |

An empty cell means Prowl reads the screen for that agent, which is good but not exact. Hooks are added for that launch only; Prowl never writes to your agent's settings.

`prowl agents read` gives the last complete answer for **Claude Code**, **Codex** and **TraeCode CLI**. The phone's conversation view works for **Claude Code** and **Codex**.

## Wrappers and launchers

Prowl finds an agent through `node`, `bun`, `python` and shell wrappers, through Claude Code's native installer, and through Happy (`happy-coder`), which runs the agent on a terminal of its own. Over SSH it finds agents on the host, including inside tmux: see [Remote agents over SSH](/manual/agent-states/#remote-agents-over-ssh).

## Skill folders

`prowl skills install` links Prowl's skills where each agent reads them:

| Target | Your skills | A repository's skills | Read by |
| --- | --- | --- | --- |
| `claude` | `~/.claude/skills` | `.claude/skills` | Claude Code |
| `codex` | `~/.codex/skills` | `.codex/skills` | Codex |
| `agents` | `~/.agents/skills` | `.agents/skills` | Most others: Gemini CLI, Cursor, OpenCode, Copilot, Kimi, Droid, Amp, Qoder, Pi, Oh My Pi, Grok Build… |
| `devin` | `~/.config/devin/skills` | `.devin/skills` | Devin |
| `antigravity` | `~/.gemini/antigravity-cli/skills` | `.agents/skills` | Antigravity |
| `trae` | `~/.trae/skills` | `.agents/skills` | TraeCode CLI |

## Your own tool

Not on the list? Any program in a pane can report its state with [OSC 7501](https://www.superlogical.com/rex/docs/build/program-status) or with `prowl agents signal`. Reports from unverified programs are kept and compared, and an agent is added to the trusted list once its reports have been checked against real sessions. [Open an issue](https://github.com/onevcat/Prowl/issues) to ask for an agent.
