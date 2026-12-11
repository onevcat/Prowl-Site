---
title: Custom Commands & Scripts
nav: Custom Commands
description: Turn the commands you type every day into toolbar buttons and hotkeys, and let each new worktree set itself up. Run, Setup and Archive scripts, and custom commands.
keywords: [custom command, custom action, run script, setup script, archive script, button, hotkey, toolbar, PROWL_WORKTREE_PATH, PROWL_ROOT_PATH, close on success, new split, in place]
related: [projects, workflows, command-palette, reference/settings]
sources:
  - docs/components/custom-actions.md
  - App/Sources/Features/Settings/Views/CustomCommandsEditor.swift
---

Some commands you run in every worktree: start the dev server, run the tests, install dependencies. Prowl gives them a place, so they are one key away and every new worktree starts ready.

![Repo Settings listing custom commands, each with an icon, a name, a command and a shortcut](/images/shots/custom-commands.webp "Custom commands: an icon, a name, a command, a key.")

## Four places for a command

| | How many | Runs | Set it in |
| --- | --- | --- | --- |
| **Run Script** | One per repository | When you press `⌘R`; `⌘.` stops it | Repo Settings |
| **Setup Script** | One per repository | Right after Prowl creates a worktree | Repo Settings |
| **Archive Script** | One per repository | Right before a worktree is archived | Repo Settings |
| **Custom Commands** | As many as you like | From the toolbar, a hotkey or `⌘P` | **Settings → Commands** (every repository) or Repo Settings (one) |

Every script and command gets two variables, so it never has to guess where it is:

- `PROWL_WORKTREE_PATH`: the worktree it runs for.
- `PROWL_ROOT_PATH`: the repository's main folder.

**Repo Settings → Environment Variables** adds your own variables to all of them.

> [!TIP]
> A Setup Script makes a worktree an agent can use at once: `npm ci && cp "$PROWL_ROOT_PATH/.env" .`. If an **Archive Script** fails, the worktree is not archived, and you see why.

## Custom commands

Each command has an icon, a name, the command itself, and how it runs:

- **New Tab**: in a new tab.
- **New Split**: in a split next to the focused pane, in the direction you choose.
- **In Place**: typed into the focused pane, as if you typed it.

New Tab and New Split can **Close on success**: the tab closes shortly after the command exits with 0, and stays open to show you a failure.

Click the shortcut cell to record a key. A custom command's key wins over Prowl's own shortcuts; if it collides with one, Prowl asks whether to replace it.

Enabled commands appear in the toolbar, the **Worktrees** menu and the [command palette](/manual/command-palette/). Repository commands come first, then global ones. A global command can be turned off for one repository in its Repo Settings without changing it everywhere.

### Ideas

| Command | Runs as |
| --- | --- |
| `npm run dev` | New Split, stays open |
| `swift build` on `⌘B` | New Tab, close on success |
| `git push && gh pr create --fill` | New Tab |
| `claude -p "review the current diff and list the risks"` | New Tab |
| `/compact` | In Place, to the agent in the focused pane |

> [!CAUTION]
> **In Place** types into whatever pane has focus. Check where you are before you press the key.

For a job that needs several agents in turn, writing, then reviewing, then fixing, use a [workflow](/manual/workflows/) instead.
