---
title: Agent States
nav: States
description: The four states every agent is in (Working, Blocked, Done, Idle), how Prowl reads them from the process, the screen and the agent itself, and where the evidence stops.
keywords: [agent detection, working, blocked, done, idle, unknown, state, status, heuristic, osc 7501, program status, hooks, native signal, ssh, tmux, remote agent, spinner, worktree indicator]
related: [active-agents, notifications, reference/agents, remote-projects]
sources:
  - docs/components/agent-detection.md
  - docs/concepts.md
---

Prowl watches every pane. When an agent runs in one, Prowl gives it one of four states, and everything else (the [Active Agents](/manual/active-agents/) list, the [Agent Island](/manual/agent-island/), [notifications](/manual/notifications/), Canvas cards, `prowl agents`) shows that same state.

## The four states

| State | What it means | What you do |
| --- | --- | --- |
| <span class="state state-working">Working</span> | The agent is thinking, running a tool, or writing. | Nothing. Leave it. |
| <span class="state state-blocked">Blocked</span> | It is waiting for a person: a permission prompt, a question, a sign-in. | Go and answer. This is the one that needs you. |
| <span class="state state-done">Done</span> | It finished a turn, and you have not looked yet. | Read the result. |
| <span class="state state-idle">Idle</span> | It finished, and you have seen it. Or it is waiting at an empty prompt. | Give it the next task, when you like. |

**Done becomes Idle when you actually look**: the worktree and tab are selected, the pane is focused, and the Prowl window is in front. Leaving a pane selected while Prowl is hidden or minimized does not count, so a finish you did not see stays Done.

Prowl always shows a state as its word, never as a colour alone. The colours are the same everywhere, in Prowl and on this site: <span class="state state-blocked">blocked</span> red, <span class="state state-done">done</span> blue, <span class="state state-working">working</span> amber, <span class="state state-idle">idle</span> grey.

## How Prowl knows

Prowl uses the best evidence it has, in this order:

1. **The agent says so.** Some agents report their own state to the terminal with the [program status protocol](https://www.superlogical.com/rex/docs/build/program-status) (OSC 7501). For the versions Prowl has verified, that report decides, the moment it arrives. Claude Code, Codex, Pi, Oh My Pi, Copilot, Qwen Code, Qoder, Amp, Antigravity, Devin, Droid and Grok Build are on the list today.
2. **Hooks, for profile launches.** An agent started from an [agent profile](/manual/agent-profiles/) gets launch-only hooks (Claude Code, Codex, Copilot, Droid, Qoder, Pi, Oh My Pi, OpenCode). End of turn and permission prompts then arrive as exact events.
3. **The process.** Prowl reads the pane's foreground process to know *which* agent runs. It sees through wrappers (`node`, `bun`, `python`), Claude Code's native installer, and launchers such as Happy.
4. **The screen.** Otherwise Prowl reads the live part of the agent's screen: its spinner or status row means Working, a numbered permission choice means Blocked, an empty composer means Idle. Each agent has its own rules, anchored to its live input box so old transcript text cannot fool them.

Prowl looks at a pane about every 300 ms once an agent is in it, every 2 s for a short while after you type in a quiet pane, and not at all in panes where nothing happens. With shell integration, an agent that exits disappears from the list within a fraction of a second.

> [!NOTE]
> Screen reading is a best guess. A very short command can slip between two looks, and an unusual prompt can read as the wrong state. Blocked is the reliable one: it is always a real prompt. For automation that must know a task is *finished*, use a dispatch receipt: see [the prowl CLI](/manual/cli/#hand-an-agent-a-task-and-wait).

A few things Prowl deliberately does not count as Working: a background subagent, a starfield animation, a scrolled-back view of the transcript (Prowl keeps the last state until you return to the bottom).

## In the sidebar

A worktree row shows a spinner while anything in it is busy: a Working agent, or a terminal command that reports progress. A **Blocked** agent shows a red attention icon there instead, because a spinner would tell you to wait. `prowl list` reports both as `running`; use `prowl agents` to tell them apart.

## Your own programs can report too

A script or tool in a pane can send its own events:

```bash
prowl agents signal turn-ended --detail "Review complete"
prowl agents signal needs-input
```

Prowl knows which pane sent it from the process, not from focus. Any program that writes OSC 7501 is also stored and compared, and only verified agents' reports decide the state.

## Remote agents over SSH

Run `ssh host` in a pane and start an agent there: Prowl shows that agent in Active Agents, with its state, like a local one. Nothing is installed on the host, and no rc file changes.

- **Consent first.** The first `ssh` Prowl can read asks **Detect agents on *host*?** in the toolbar status. **Turn On** starts at once, **Not Now** asks again after a restart, **Turn Off** stops asking. Prowl opens no connection until you choose. The answer lives in **Settings → Agents → Display → Detect agents in SSH sessions**. [Remote projects](/manual/remote-projects/) do not ask: adding one already agreed.
- **How.** Prowl opens a second, read-only SSH connection to the same target (it resolves `ProxyJump`, port and `-F` with `ssh -G`) and reads the remote session's foreground process about once a second. The session is found by `LC_PROWL_PANE`, which default OpenSSH settings forward.
- **tmux.** If the remote foreground is a tmux client, Prowl follows it to the active tmux pane and reads that pane's screen. One level of tmux only.
- **What you see.** The pane shows `user@host` in its corner for a few seconds, and the tab a network glyph. The Active Agents row shows the host. If the host stops answering, the row greys out with "Last seen … ago"; a Blocked state stays red.
- **Limits.** Remote agents cannot be the target of a dispatch with a receipt or a workflow step (`REMOTE_AGENT_UNSUPPORTED`). Prowl never reads their session files or hooks.

Set `PROWL_REMOTE_AGENT_DETECTION=0` to turn the feature off without being asked, or any other value to turn it on.

## Supported agents

Claude Code, Codex, Gemini CLI, Cursor Agent, Cline, OpenCode, GitHub Copilot, Kimi Code, Factory Droid, Amp, Pi, Oh My Pi, Qoder CLI, Qwen Code, Grok Build, Devin, Antigravity and TraeCode CLI. [Supported agents](/manual/reference/agents/) shows what each one can do.
