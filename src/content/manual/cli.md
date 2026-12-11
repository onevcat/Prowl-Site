---
title: The prowl CLI
nav: The prowl CLI
description: Drive Prowl from a script or from an agent. Find panes, read their screens, send input, launch agents with a task and wait for a real receipt.
keywords: [cli, prowl command, command line, automation, script, socket, list, agents, read, send, key, create tab, create pane, dispatch, wait, json, pane id, skills]
related: [reference/cli, for-agents, workflows, agent-profiles]
sources:
  - docs/components/cli.md
  - CLI/Sources/prowl/Commands/OpenCommand.swift
---

`prowl` is a command-line tool that talks to the running app. Everything you can see in Prowl, a script can see: which panes exist, which agents are in them, what is on their screens. And everything you do by hand, a script can do: open a tab, type into a pane, start an agent with a task, wait until it is done.

Your agents can use it too. That is the point: an agent that can see its neighbours can check on them, hand them work, and wait for their answer.

## Install it

**Settings → Agents → CLI & Skills → Install**, or **Install Command Line Tool** in the command palette. It links `prowl` into `/usr/local/bin`.

The same settings page shows the socket `prowl` uses and whether Prowl is listening on it. Then teach your agents how to use it:

```bash
prowl skills install
```

That links the `prowl-cli` and `prowl-workflow` skills into every agent skill folder it finds (Claude Code, Codex, `~/.agents`, Devin, Antigravity, TraeCode CLI). The links point into the app, so they update with it.

> [!NOTE]
> `prowl open` starts Prowl if it is not running. Every other command needs Prowl running and answers `APP_NOT_RUNNING` otherwise.

## The shape of every command

- Add `--json` for output a program can read. Every response is `{"ok": true, "data": …}` or `{"ok": false, "error": {"code": …}}`.
- Exit code `0` means success, `1` a failure the app reported, `64` a mistake in the command line itself. A command-line mistake prints plain text even with `--json`, so check the exit code before you pipe to `jq`.
- Pick what a command acts on with **one** of `--pane`, `--tab`, `--worktree`, or `-t` (which guesses). With none, it acts on the focused pane. `create tab`, `create pane` and `close` are stricter: they need an explicit worktree, anchor pane or target, and take no `-t`.

Text output shows short handles like `p7` (a pane) and `t3` (a tab). They are handy when you type, and valid until Prowl restarts. JSON gives the real IDs.

> [!IMPORTANT]
> **Never pick a pane by its tab title.** Any program can set any title. Use `pane.id` from `prowl list --json`, or a `pN` handle you just read.

## Look around

```bash
prowl list                 # every project, tab and pane
prowl agents               # only the panes with an agent, and their state
prowl agents --json | jq -r '.data.agents[] | select(.status == "blocked") | .pane.id'
```

`prowl agents read p7` gives a Claude Code, Codex or TraeCode CLI agent's state, what it is blocked on, and its last finished answer.

## Read a pane and type into it

```bash
prowl read p7 --last 50                      # the last 50 lines on screen
prowl read p7 --wait-stable --json           # wait until the screen stops changing, then read
prowl send p7 "npm test"                     # type, press Return, wait for the command to finish
prowl send p7 "npm test" --capture --json    # …and return its output
prowl send p7 "draft" --no-enter             # type without pressing Return
prowl key p7 esc                             # press a key
prowl key p7 down --repeat 3
```

`--capture` needs Ghostty shell integration in that pane. Inside an agent's full-screen interface it is not available (`CAPTURE_UNSUPPORTED`); use `read --wait-stable` instead.

## Open things

```bash
prowl open ~/code/my-app                     # open (or add) a project, and bring Prowl forward
prowl create tab my-app                      # a new tab in a worktree
prowl create pane p7 --direction right       # a split beside a pane
prowl focus p7
prowl canvas layout tile --show
prowl close p9
```

`open` is for getting somewhere, not for getting a new pane: when you need a pane to work in, use `create tab` or `create pane`, and keep the `pane.id` it returns.

## Hand an agent a task and wait

This is the recipe that makes multi-agent work reliable. Launch an agent from a [profile](/manual/agent-profiles/) with a first task on stdin:

```bash
dispatch=$(prowl create pane "$PROWL_PANE_ID" --direction right \
  --profile "Claude Reviewer" --prompt - --json <<'EOF' | jq -r '.data.dispatch.id'
Review the uncommitted changes in this worktree. List real problems only.
EOF
)
prowl agents wait --dispatch "$dispatch" --timeout 600 --json
```

Prowl adds one instruction to the task: finish by running `prowl agents dispatch-complete --outcome succeeded|failed --summary "…"`. The wait ends on that **receipt**, not on a guess from the screen. It also ends, with a clear code, if the agent needs input, gives up, or its pane closes.

To give an agent that is already running its next task (and keep its context), dispatch into its pane once it is idle:

```bash
prowl agents dispatch p8 --prompt - --json <<'EOF'
Round 2: re-check the fixes and report anything still wrong.
EOF
```

If you only need to know about a *state*, not a finished task, wait on the state:

```bash
prowl agents wait p8 --until blocked --timeout 120
prowl agents wait p8 --until idle
```

For anything longer than two steps, write a [workflow](/manual/workflows/) and let Prowl do the waiting.

## Know who you are

Every pane starts with `PROWL_PANE_ID` set to its own ID, and with `PROWL_WORKTREE_PATH` and `PROWL_ROOT_PATH`. A script that might act on panes should compare every target against `PROWL_PANE_ID`, so it never types into itself.

Inside Codex, commands can run in a shared background process that carries another pane's variables. There, take your pane from `prowl list --json` → `.data.caller.pane.id`. [For agents](/manual/for-agents/) has the full snippet.

## A whole loop

```bash
pane=$(prowl create tab my-app --json | jq -r '.data.target.pane.id')
if [ "$pane" != "$PROWL_PANE_ID" ]; then
  prowl send --pane "$pane" "swift build" --capture --timeout 300 --json
  prowl close "$pane" --json
fi
```

## Where next

- [CLI reference](/manual/reference/cli/): every command, option and error code.
- [For agents](/manual/for-agents/): the rules an agent should follow, in one page.
- The complete, agent-facing specification is [`docs/components/cli.md`](https://github.com/onevcat/Prowl/blob/main/docs/components/cli.md) in the Prowl repository.
