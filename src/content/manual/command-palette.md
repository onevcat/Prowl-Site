---
title: Command Palette
description: "⌘P, then type: every action in Prowl, with its current shortcut beside it."
keywords: [command palette, ⌘P, cmd+p, launcher, fuzzy search, actions, recent, launch agent, run workflow, custom command]
related: [reference/shortcuts, agent-profiles, custom-commands, pull-requests]
sources:
  - docs/components/command-palette.md
---

Press `⌘P`, type a few letters, press `↩`. Nearly everything Prowl can do is in the palette, with its shortcut shown next to it. If you forget a key, the palette remembers it for you: it shows your own bindings, including ones you changed.

![The command palette: a search field over a list of actions, each with its shortcut on the right](/images/shots/command-palette.webp "The command palette. Type, then Return.")

- `↑` `↓` (or `⌃P` `⌃N`) to move, `↩` to run, `Esc` to close.
- With nothing typed, it shows **Recent** actions above **Suggested** ones.
- With a query, it ranks by match and by how often you use the action.

## What is in it

What you see depends on where you are: pull request actions only when the project has one, Canvas actions only in Canvas.

- **Agents**: **Launch Agent: *profile*** for each [profile](/manual/agent-profiles/), and **Run Workflow: *name*** for each [workflow](/manual/workflows/).
- **Your commands**: every enabled [custom command](/manual/custom-commands/).
- **Views**: the sidebar, Active Agents, Canvas, Shelf, the diff, and Canvas layouts.
- **Getting around**: any project by name, **Jump to Latest Unread**, Reveal in Finder, Copy Path.
- **Worktrees**: New Worktree, Run Script, Stop Script, Rename Branch, Pin, Delete, archived worktrees.
- **Pull request**: open, mark ready, merge, close, re-run failed jobs, copy CI failure logs. See [Pull requests](/manual/pull-requests/).
- **Terminal**: font size, find, tabs and panes.
- **Prowl**: Settings, Open Repository, New Workspace, **Install Command Line Tool**, Check for Updates.

In Canvas, project actions apply to the focused card.
