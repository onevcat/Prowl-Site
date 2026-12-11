---
title: Concepts
description: The handful of ideas behind Prowl, from repository to pane, the four agent states, and the three views, with a glossary of every term the manual uses.
keywords: [mental model, hierarchy, glossary, terminology, worktree, tab, pane, surface, book, spine, card, view mode, normal, canvas, shelf]
related: [projects, agent-states, canvas, shelf]
sources:
  - docs/concepts.md
  - docs/components/view-modes.md
---

## The tree

Everything in Prowl hangs on one tree:

```text
Repository     a project in the sidebar: a git repository, a plain folder, or a workspace
└─ Worktree    one branch, checked out in its own folder
   └─ Tab      a terminal tab in that worktree
      └─ Pane  one terminal session; a tab can be split into several
```

**Repository.** A folder you added to Prowl. It comes in a few kinds:

| Kind | What it is | Worktrees, diff, pull requests |
| --- | --- | --- |
| Git repository | A folder under git. | Yes |
| Plain folder | Any other folder. Terminals and scripts work; Git features do not. Run `git init` in it and Prowl upgrades it. | No |
| [Workspace](/manual/workspaces/) | A folder that gathers several repositories for one task, described by `.prowl/workspace.json`. | Per repository inside it |
| [Remote project](/manual/remote-projects/) | A git repository or folder on another machine, reached over SSH. | Worktrees yes; diff no |

**Worktree.** A [git worktree](https://git-scm.com/docs/git-worktree) is a second working copy of a repository, on its own branch, in its own folder. It is the unit of work you hand to an agent: two agents in two worktrees cannot overwrite each other's files. The folder you added is the **main worktree**; it cannot be archived, deleted or renamed.

**Tab.** A terminal tab inside one worktree. A worktree can hold many.

**Pane.** One live terminal session, rendered by Ghostty. A tab starts with one pane and splits into more. The CLI and the app both call it a pane; you may also see *surface*, which means the same.

## Agents and their states

Prowl watches every pane. When it recognizes a coding agent there (Claude Code, Codex and [many more](/manual/reference/agents/)), it names the agent's state:

| State | Meaning | What to do |
| --- | --- | --- |
| **Blocked** | The agent waits for you: a permission prompt, a question, a sign-in. | Look now. |
| **Done** | The agent finished, and you have not looked at the pane since. | Review when you can. |
| **Working** | The agent is busy. | Nothing. |
| **Idle** | Nothing is happening, and you have seen it. | Give it work, or close it. |

Done turns into Idle once you actually look at the pane in Prowl's front window. The colors are the same everywhere (red, blue, amber, grey), and always come with the word. [Agent states](/manual/agent-states/) explains how Prowl knows.

## Three views of the same tree

Switching views rearranges the window; it never touches your running sessions.

| View | What you see | Best for | Toggle |
| --- | --- | --- | --- |
| **Normal** | The sidebar, and one worktree's tabs and splits. | Focused work on one branch. | Leave Canvas or Shelf |
| [**Canvas**](/manual/canvas/) | Every tab as a live terminal card on a zoomable board. | Watching many agents; typing into several at once. | `⌘⌥↩` |
| [**Shelf**](/manual/shelf/) | Worktrees as book spines down the sides, one open in the middle. | Walking through agents one at a time from the keyboard. | `⌘⇧↩` |

**Settings → General → Default Views → Open when launching Prowl** picks the view Prowl starts in.

## Where Prowl keeps things

Settings live in `~/.prowl/`, per repository settings in `~/.prowl/repo/`, and the CLI talks to the app through a socket in `~/Library/Application Support/com.onevcat.prowl/`. Your repositories hold nothing of Prowl's unless you add it: a `.prowl/workflows/` folder for shared [workflows](/manual/workflows/), or a workspace's `.prowl/workspace.json`. [Files & folders](/manual/reference/files/) has the full list.

## Glossary

- **Active Agents**: The live list of every detected agent, at the bottom of the sidebar. See [Active Agents](/manual/active-agents/).
- **Agent Island**: The same list, around the notch or over the menu bar, visible from any app. See [Agent Island](/manual/agent-island/).
- **Agent Profile**: A named way to launch an agent: runtime, model, effort, mode, where the pane opens. See [Agent Profiles](/manual/agent-profiles/).
- **Archived worktree**: Hidden from the sidebar, still on disk, restorable. `⌘⌃A` lists them.
- **Book, spine**: A worktree in Shelf view, drawn as a vertical strip.
- **Broadcast**: Typing into one Canvas card while several are selected, so every selected card receives the same input.
- **Card**: A tab in Canvas view.
- **Custom command**: A command of yours with a toolbar button, an icon and a hotkey. See [Custom commands](/manual/custom-commands/).
- **Dispatch**: A task handed to an agent through the CLI, with a receipt the agent returns when it is done. See [the prowl CLI](/manual/cli/).
- **Main worktree**: The repository folder itself. It cannot be archived, deleted or renamed.
- **Pinned worktree**: A worktree kept at the top of its repository.
- **Remote project**: A repository or folder on another machine over SSH. See [Remote projects](/manual/remote-projects/).
- **Run script, setup script, archive script**: Per repository commands: one to run on demand (`⌘R`), one after a worktree is created, one before it is archived.
- **Workflow**: A file that scripts several live agents through steps, such as a review loop. See [Workflows](/manual/workflows/).
- **Workspace**: One folder that gathers several repositories so one agent can work across them. See [Workspaces](/manual/workspaces/).
