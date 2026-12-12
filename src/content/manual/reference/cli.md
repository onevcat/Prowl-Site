---
title: CLI Reference
nav: CLI reference
description: Every prowl command and option at a glance, the JSON envelope, exit codes, and the error codes worth handling.
keywords: [cli reference, prowl commands, options, flags, selectors, json, exit code, error codes, list, agents, read, send, key, create, close, canvas, profiles, projects, skills, workflow]
related: [cli, for-agents, reference/files]
sources:
  - docs/components/cli.md
---

A map of the whole `prowl` command. For the ideas and recipes, read [the prowl CLI](/manual/cli/) first. For every detail (every JSON field, every edge case) the agent-facing specification is [`docs/components/cli.md`](https://github.com/onevcat/Prowl/blob/main/docs/components/cli.md) in the Prowl repository, and `prowl <command> --help` is always current.

## Conventions

| | |
| --- | --- |
| Output | Text by default. `--json` on any command gives `{"ok", "command", "schema_version", "data"}` or `{"ok": false, "error": {"code", "message"}}`. `--no-color` turns off colour. |
| Exit code | `0` success · `1` the command failed (JSON error with a code) · `64` the command line is wrong (plain text, even with `--json`) |
| Selectors | One of `--pane <uuid\|pN>`, `--tab <uuid\|tN>`, `--worktree <id\|name\|path>`, or `-t, --target <value>`. Most commands also take the target as their first argument. None means the focused pane, except for `create` and `close`, which need an explicit target and take no `-t`. |
| Handles | `p7`, `t3` from text output. Valid until Prowl restarts; never reused. |
| App | `prowl open` launches Prowl if needed. Everything else needs it running (`APP_NOT_RUNNING`). `prowl skills` and `prowl workflow validate` work with Prowl closed. |

## Look

| Command | What it does |
| --- | --- |
| `prowl list` | Every worktree, tab and pane, with `pane.id`, `cwd`, `agent` and `task.status`. JSON also has `caller`, the pane that ran the command. |
| `prowl agents` | Every detected agent: its pane, `status` (`blocked`, `working`, `done`, `idle`), project and session. |
| `prowl agents read <pane>` | State, blocker text and the last complete answer of a Claude Code, Codex or TraeCode CLI agent. `--result-only`, `--max-bytes` (up to 4 MiB). |
| `prowl read [target]` | The pane's text. `--last <n>`, `--wait-stable` (with `--stable-interval` 50–5000 ms, `--stable-period` 100–60000 ms, `--wait-timeout` 1–300 s), `--source viewport\|detection`. |

## Act

| Command | What it does |
| --- | --- |
| `prowl send [target] [text]` | Type text and press Return. Text from the argument or stdin, not both. `--no-enter`, `--no-wait`, `--capture` (needs shell integration), `--timeout` 1–300 s (default 30). |
| `prowl key [target] <token>` | Press a key: `enter`, `esc`, `tab`, arrows, `ctrl-c`, `cmd-k`… `--repeat` 1–100. |
| `prowl focus [target]` | Bring Prowl forward and focus that pane. |
| `prowl open [path]` | Open or add a project, or just bring Prowl forward. The default command. |
| `prowl create tab <worktree>` | A new tab. The worktree is required (positional or `--worktree`). `--path`, `--profile`, `--prompt -`, `--background`. |
| `prowl create pane <pane> --direction right\|left\|up\|down` | A split beside a pane (UUID or `pN`). `--profile`, `--prompt -`, `--background`. |
| `prowl close <target>` | Close a pane or tab. Needs an explicit target. `--force` skips the confirmation. |
| `prowl canvas show\|hide\|status` | Switch to or from Canvas, or report its state. |
| `prowl canvas layout arrange\|organize\|tile [--show]` | Lay the cards out, and keep doing so. |
| `prowl canvas fit [--show]` | Zoom so every card is visible. |

## Agents and dispatch

| Command | What it does |
| --- | --- |
| `prowl agents dispatch <pane> --prompt -` | Give an idle agent a new task, with a receipt. `--on-draft refuse\|replace\|discard`. |
| `prowl agents dispatch-complete --outcome succeeded\|failed --summary "…"` | Run by the worker: report its task done. |
| `prowl agents dispatch-abandon --dispatch <id> --reason "…"` | Give up on a dispatch. |
| `prowl agents wait --dispatch <id>` | Wait for that receipt. |
| `prowl agents wait <pane> --until idle\|blocked\|changed\|exit` | Wait for a state. `--min-confidence`, `--timeout` 1–600 s (default 600), `--include-screen` 1–200 lines. |
| `prowl agents signal turn-ended\|needs-input …` | Report an event from inside a pane. `--detail`. |

## Profiles

| Command | What it does |
| --- | --- |
| `prowl profiles list` | Every profile, with its runtime, `revision`, and whether its CLI is found. |
| `prowl profiles runtimes` | What a profile of each runtime can set. |
| `prowl profiles add --runtime <r> --name <n>` | A new profile. `--model`, `--reasoning-effort`, `--duplicate-of <id> --source-revision <rev>`. |
| `prowl profiles update <id> --base-revision <rev>` | Change name, model, effort or execution mode. An empty value returns to the default. |

Storing a profile that runs unrestricted needs `--confirm-unrestricted`.

## Projects

| Command | What it does |
| --- | --- |
| `prowl projects suggest` | Git repositories near your projects, newest first. |
| `prowl projects resolve <path>` | What project a folder would add, without adding it. |
| `prowl projects add <path> --expected-root <root>` | Add it. |
| `prowl folders list [path]` | One level of subfolders. |

## Skills

Local only: these never talk to the app.

| Command | What it does |
| --- | --- |
| `prowl skills list` | Every bundled skill and where it is installed. |
| `prowl skills install [skill…]` | Link skills into agent folders. `--target claude\|codex\|agents\|devin\|antigravity\|trae` (repeatable), `--scope user\|project`, `--path`. |
| `prowl skills uninstall [skill…]` | Remove the links. |
| `prowl skills path <skill>` | Where a bundled skill lives. |

## Workflows

| Command | What it does |
| --- | --- |
| `prowl workflow list [target]` | The workflows a worktree can see. |
| `prowl workflow run <id\|name> [source]` | Start one. `--role r=<profile or pane>`, `--input k=v`, `--skip <step>`. |
| `prowl workflow status [run-id]` | A run's state. With nothing, the calling pane's run. |
| `prowl workflow read` / `deliver` | Used by agents inside a run, with the exact command Prowl gives them. |
| `prowl workflow cancel <run-id>` | Stop a run. Panes stay open. |
| `prowl workflow validate <bundle>` | Check a `.pwlworkflow`. Works with Prowl closed. |
| `prowl workflow test-action <workflow> <action>` | Run one script action for real. `--input-json`. |
| `prowl workflow schema [--action]` | The JSON Schema. |

`prowl handoff` is retired (`HANDOFF_RETIRED`): use `prowl workflow run prowl.handoff`. `prowl tab` and `prowl pane` are deprecated: use `create` and `close`.

## Error codes worth handling

| Code | Meaning | What to do |
| --- | --- | --- |
| `APP_NOT_RUNNING` | No Prowl on the socket. | Start Prowl, or `prowl open`. |
| `SOCKET_PERMISSION_DENIED` | A sandbox blocked the socket. | Allow the socket path in the agent's sandbox. |
| `TARGET_NOT_FOUND` / `TARGET_NOT_UNIQUE` | The selector matched nothing, or several. | `prowl list` again; use `--pane` with a UUID. |
| `INVALID_ARGUMENT` | A bad flag or combination. | Check `--help`. |
| `CAPTURE_UNSUPPORTED` | The pane has no shell integration. | Use `read --wait-stable`. |
| `WAIT_TIMEOUT` | Nothing happened in time. | Raise `--timeout`, or wait again. |
| `AGENT_NOT_FOUND` | No agent in that pane (yet). | Wait until `prowl agents` lists it. |
| `DISPATCH_TARGET_BUSY` | The agent is working, blocked, or has a draft in its input. | Wait for idle, or `--on-draft replace`. |
| `DISPATCH_PENDING` | The pane already has an open task. | Wait for it, or abandon it. |
| `DISPATCH_NEEDS_INPUT` / `DISPATCH_FAILED` / `AGENT_GONE` | How a dispatch wait ended. | Read `.error.details`. |
| `PROFILE_NOT_FOUND` | No enabled profile with that name or ID. | `prowl profiles list`. |
| `REMOTE_AGENT_UNSUPPORTED` | The agent runs over SSH. | It can be watched, not dispatched to. |
| `SOURCE_REQUIRED` | Prowl could not tell which pane you are. | Pass the source pane explicitly. |
| `WORKFLOW_INVALID` | The workflow file has errors. | `prowl workflow validate`. |

## Environment

`PROWL_CLI_SOCKET`, `PROWL_PANE_ID` and the other variables are in [Files & environment](/manual/reference/files/).
