---
title: Install Prowl
nav: Install
description: Download Prowl or install it with Homebrew, set up the optional tools it works with, and keep it up to date.
keywords: [download, homebrew, brew, dmg, requirements, macos 26, update, sparkle, gh, command line tool, uninstall]
related: [quick-start, cli, troubleshooting]
sources:
  - README.md
  - docs/components/updates.md
  - docs/components/settings.md
  - docs/components/github-pull-requests.md
  - docs/components/cli.md
---

Prowl is free and open source. It needs **macOS 26 or later**.

## Download

Pick one:

- **Disk image.** Download [Prowl.dmg](https://github.com/onevcat/Prowl/releases/latest/download/Prowl.dmg) and drag Prowl to Applications. Releases are signed and notarized.
- **Homebrew.**

  ```bash
  brew install --cask onevcat/tap/prowl
  ```

Then open Prowl. With no project yet, the window offers **Open Repository**; the [quick start](/manual/quick-start/) takes it from there.

## What Prowl works with

Prowl is a terminal, so it works with whatever you run in it. A few tools unlock more:

| Tool | What it adds | Without it |
| --- | --- | --- |
| `git` | Worktrees, branches, diffs. Apple's Command Line Tools are enough; any working Git on your login shell's `PATH` is used. | Folders open as plain folders: terminals and scripts only. |
| An agent CLI | Claude Code, Codex, Gemini CLI, Cursor Agent, Copilot, Pi and [others](/manual/reference/agents/). Prowl detects the ones you have and makes an [Agent Profile](/manual/agent-profiles/) for each. | You can still run any program; there is just no agent to watch. |
| [`gh`](https://cli.github.com), signed in with `gh auth login` | Pull request state, CI checks, and merge or re-run from the [command palette](/manual/pull-requests/). Prowl uses `gh`'s login and never handles tokens. | No pull request features. |
| SSH keys in your agent or `~/.ssh/config` | [Remote projects](/manual/remote-projects/) on other machines. | Local projects only. |

## Install the command-line tool

The `prowl` command lets you, and your agents, drive the running app from a shell. Install it from **Settings → Agents → CLI & Skills → Install**, or from the command palette (`⌘P`) → **Install Command Line Tool**. It links `prowl` into `/usr/local/bin` and asks for an administrator password if that folder needs one.

Then link the bundled agent skills, so your agents know when and how to use it:

```bash
prowl skills install
```

See [the prowl CLI](/manual/cli/) for what it can do.

## Updates

Prowl updates itself with Sparkle:

- It checks in the background about once an hour (**Settings → Updates**). When an update is ready, a badge appears next to the notification bell in the toolbar.
- **Check for Updates** is `⌘⇧U`, in the app menu, or in the command palette.
- Installing always asks first: **Install and Relaunch**, or **Later**. Later does not skip the version; you are asked again next time.

If you installed with Homebrew, `brew upgrade --cask prowl` also works. The two channels are independent.

The [release notes](/releases/) list what changed in each version.

## Language

The app is available in English and Simplified Chinese. **Settings → General → Language** follows the system by default; a change applies at the next launch.

## Uninstall

Quit Prowl and move it to the Trash. Your settings stay in `~/.prowl/` until you remove that folder; [Files & folders](/manual/reference/files/) lists everything Prowl writes. Removing the app does not touch your repositories or worktrees.
