---
title: Troubleshooting
description: The problems people actually run into, what causes each one, and how to fix it. Git and privacy, pull requests, agent states, the CLI socket, SSH, the island, workflows.
keywords: [troubleshooting, problem, error, fix, git unavailable, unable to read repository, files and folders, full disk access, gh, pull requests missing, app not running, socket, not listening, sandbox, capture unsupported, ssh password, remote, notch, menu bar, bug report]
related: [reference/files, reference/cli, install]
sources:
  - docs/components/repositories-and-worktrees.md
  - docs/components/github-pull-requests.md
  - docs/components/cli.md
  - docs/components/remote-folders.md
  - docs/components/agent-detection.md
  - docs/components/agent-island.md
  - docs/components/workflows.md
---

## Git is unavailable or Unable to read repository

A project's row shows one of these when Prowl cannot run Git there. Click the warning icon for the reason, and **Copy Details** for the full output.

- **"macOS denied access to this folder"** is the usual one. Your project is in a folder macOS protects (Desktop, Documents, Downloads, iCloud Drive, an external drive). Open **System Settings → Privacy & Security → Files and Folders** (or **Full Disk Access**) and allow Prowl.
- **No working Git.** Prowl uses the first Git that works on your login shell's `PATH`. Apple's Git needs the Command Line Tools: run `xcode-select --install`. Homebrew's Git works too.
- **A broken repository** shows Git's own error in the details.

Then click **Retry**, or press `⌘⇧R`. Your terminals keep running the whole time, and Prowl never turns a Git project into a plain folder because of an error.

## Pull requests do not appear

1. Check that **Settings → GitHub → Enable GitHub integration** is on. The same page says whether `gh` was found and signed in.
2. In a terminal: `gh auth status`. If you are not signed in, `gh auth login`.
3. If the repository needs a different GitHub account than your active one, choose it under **Repo Settings → GitHub identity**.
4. Check **Repo Settings → Fetch pull request state** is on.

A new pull request can take up to five minutes to appear for a worktree you are not looking at; select the worktree to check at once. If the toolbar says **GitHub rate-limited**, click it: it shows which request GitHub refused and when Prowl will try again.

## An agent is missing, or its state looks wrong

- **Not in Active Agents at all.** Prowl may not know that CLI: check [Supported agents](/manual/reference/agents/). An agent started by an unusual wrapper may also hide from it.
- **Stuck on Working, or Idle while it works.** Screen reading is a best guess. Scroll the agent back to the bottom of its output: while you look at its history, Prowl keeps the last state. A newer version of the agent can change its screen; [report it](https://github.com/onevcat/Prowl/issues) with a screenshot.
- **For exact states**, launch the agent from a [profile](/manual/agent-profiles/), and keep it up to date: recent Claude Code, Codex, Copilot, Pi and others report their state themselves.

## The prowl command cannot reach Prowl

| You see | Do this |
| --- | --- |
| `APP_NOT_RUNNING` | Start Prowl. Only `prowl open` starts it for you. |
| **Not listening** in **Settings → Agents → CLI & Skills** | Usually another copy of Prowl owns the socket (a second build, for example). Quit it. |
| `SOCKET_PERMISSION_DENIED` from an agent | The agent's sandbox blocks the socket. Allow `~/Library/Application Support/com.onevcat.prowl/cli.sock` in that agent's sandbox settings, or approve the `prowl` command when it asks. Do not turn the sandbox off. |
| `command not found: prowl` | Install it: **Settings → Agents → CLI & Skills → Install**. |
| A newer command is "unknown" | The linked `prowl` is from another Prowl. **Install** again from the app you use. |

## `CAPTURE_UNSUPPORTED`

`prowl send --capture` needs Ghostty's shell integration in that pane, and a full-screen program (an agent, `vim`) never has it. Drop `--capture` and use `prowl read <pane> --wait-stable` instead.

## A remote project will not connect

Prowl connects to a host [without asking for anything](/manual/remote-projects/), so:

- **The host must accept a key.** A host that asks for a password or a one-time code cannot be a remote project yet. Check with `ssh -o BatchMode=yes <host> true` in a terminal: if that fails, so does Prowl.
- **A key with a passphrase** works once your SSH agent or the macOS keychain has it loaded.
- **An unknown host key** has to be accepted once, in a terminal, with a plain `ssh <host>`.

## Agents over SSH are not detected

The pane's corner shows a yellow warning; hover it for the reason.

- Prowl finds your session on the host through the `LC_PROWL_PANE` variable. Default OpenSSH forwards it (`SendEnv LC_*` and `AcceptEnv LC_*`); a server or a `-F` config without those cannot be matched.
- Only key sign-in works for Prowl's second connection, as for remote projects.
- Inside tmux, Prowl follows the default socket folder only, and one level of tmux.

## The Agent Island covers part of the menu bar

On a notched Mac the island's wings sit on the menu bar. Press `⌘⌥⇧P` to hide it, use the menu, and press it again. **Only show when agents are running** at least keeps the menu bar clear while nothing runs.

## A workflow will not start, or waits forever

- **The start sheet says the CLI is missing** or Prowl is not listening: click **Install** or **Repair** in the sheet, or see [above](#the-prowl-command-cannot-reach-prowl).
- **Needs attention**: the agent ended its turn without delivering its result. The run panel offers **Nudge Again**, **Retry**, **Accept as Delivered** and more. Prowl already nudged it once.
- **A remote agent** (`REMOTE_AGENT_UNSUPPORTED`, "runs its agent on a remote host"): agents on another machine can be watched, but cannot take part in a workflow. Workflows cannot run in a remote project yet either.

## Reporting a problem

[Open an issue](https://github.com/onevcat/Prowl/issues) with your Prowl version (**Prowl → About Prowl**) and what you expected. For a project that fails to load, include the text from **Copy Details**. Prowl writes its own log to the macOS unified log (subsystem `com.onevcat.prowl`); folder paths are hashed there, never written in full.
