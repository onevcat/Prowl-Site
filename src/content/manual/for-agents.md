---
title: For Agents
description: The page to hand your coding agent. How to read this manual as Markdown, install Prowl's skills, find its own pane, and work with other agents through the prowl CLI without stepping on anyone.
keywords: [agents, llms.txt, llms-full.txt, markdown, ai, coding agent, skill, prowl-cli, prowl-workflow, PROWL_PANE_ID, self targeting, safety, dispatch, rules]
related: [cli, reference/cli, workflows, reference/agents]
sources:
  - docs/components/cli.md
  - docs/components/workflows.md
  - docs/README.md
---

Prowl is a place where agents work side by side, and this manual is written for them as much as for you. This page is the short version for an agent: what to read, and the rules for touching anything outside its own pane.

## Read this manual as Markdown

| URL | What it is |
| --- | --- |
| [`/llms.txt`](/llms.txt) | The index: every page, one line each, by section ([llmstxt.org](https://llmstxt.org) format). Start here. |
| [`/llms-full.txt`](/llms-full.txt) | The whole manual in one file. |
| `/manual/<page>.md` | Any single page as Markdown, for example [`/manual/cli.md`](/manual/cli.md). Every page also has **Copy as Markdown**. |

The pages carry the Prowl version they were checked against. When they and the app disagree, the app's own `--help` and the [Prowl repository's docs](https://github.com/onevcat/Prowl/tree/main/docs) win.

## Give your agent this prompt

```text
You are running inside Prowl, a macOS terminal for coding agents.
Read https://prowl.cat/llms.txt to learn what Prowl can do, and
https://prowl.cat/manual/for-agents.md before you use the `prowl` command.
```

## Install the skills

Prowl ships two skills that teach an agent the details this manual leaves out:

```bash
prowl skills install            # prowl-cli and prowl-workflow, into every agent folder found
```

- **`prowl-cli`**: driving other panes and agents safely.
- **`prowl-workflow`**: writing, validating and debugging workflows.

The skills are links into the app, so they always match the installed version.

## The rules

1. **Know which pane you are.** It is `$PROWL_PANE_ID`, except inside Codex, where it is `.data.caller.pane.id` from `prowl list --json`. It is never "the focused pane": the person, `open` and `focus` all move focus.
2. **Never act on yourself by accident.** Compare every target with your own pane ID before `send`, `key` or `close`.
3. **Never pick a pane by its title.** Titles are free text that any program can set. Use `pane.id` from `--json`, or a `pN` handle you just read.
4. **Use `--json`, and check the exit code first.** A command-line mistake exits `64` with plain text, even with `--json`.
5. **Do not type into a pane that is not yours** unless the person asked for it. Prefer `prowl agents dispatch`, which refuses a busy agent or one with a half-written draft.
6. **A quiet screen is not a finished task.** Wait for a dispatch receipt (`prowl agents wait --dispatch`), or a workflow delivery.
7. **Blocked means a person is needed.** Do not answer another agent's permission prompt for it.

Find your own pane, tab and worktree:

```bash
if [ -n "${CODEX_THREAD_ID:-}" ]; then
  self="$(prowl list --json | jq -r '.data.caller.pane.id // empty')"
else
  self="$PROWL_PANE_ID"
fi
prowl list --json | jq -c --arg p "$self" '.data.items[] | select(.pane.id == $p)'
```

If nothing matches, stop: `prowl` may be talking to another Prowl. Do not guess.

## When you are given a task

If your pane was started with a task from Prowl, the task ends with an instruction to report back. Do the work, then run exactly what it says:

```bash
prowl agents dispatch-complete --outcome succeeded --summary "Fixed the flaky test; 50 runs pass"
```

One line, no control characters. Inside a workflow you get a `prowl workflow deliver …` command with a token instead; use that one, verbatim.

## Report your own state

A program can tell Prowl it finished a turn or needs a person, from inside its own pane:

```bash
prowl agents signal turn-ended --detail "Review complete"
prowl agents signal needs-input
```

Better still, if you build an agent: speak the [program status protocol](https://www.superlogical.com/rex/docs/build/program-status) (OSC 7501), and Prowl will show your state exactly.

## Where to go next

- [The prowl CLI](/manual/cli/) for the recipes, the [CLI reference](/manual/reference/cli/) for every option.
- [Workflows](/manual/workflows/) to run a multi-agent routine instead of scripting it.
- [Supported agents](/manual/reference/agents/) for what Prowl can do with each runtime.
