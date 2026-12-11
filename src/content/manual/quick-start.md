---
title: Quick start
description: Ten minutes from an empty window to two agents working side by side on their own branches, with Prowl telling you which one needs you.
keywords: [tutorial, getting started, first run, first agent, walkthrough, onboarding]
related: [concepts, agent-states, canvas, projects]
sources:
  - docs/overview.md
  - docs/components/repositories-and-worktrees.md
  - docs/components/agent-profiles.md
  - docs/components/active-agents.md
  - docs/components/canvas.md
  - docs/components/diff-view.md
  - docs/components/github-pull-requests.md
---

This walk-through uses a Git repository you already have and one or two agent CLIs, such as Claude Code and Codex. Any agent Prowl [recognizes](/manual/reference/agents/) works the same way.

## 1. Add a repository

Press `⌘⇧O` (**Open Repository**) and choose the folder. You can also drag the folder onto the sidebar, or onto Prowl's Dock icon.

The repository appears in the sidebar. Its first row is the **main worktree**: the folder you added, on whatever branch it has checked out.

## 2. Give the first task its own worktree

Press `⌘N` (**New Worktree**). Type a branch name, such as `fix/login-timeout`, or leave it blank for a generated name like `bold-cat-523`. Keep the base branch, and press `↩`.

![The New Worktree sheet with a branch name, a base branch and an option to fetch first](/images/shots/new-worktree-1200.webp "New Worktree. The branch name can stay blank; on a Mac with Apple Intelligence, Prowl may suggest one.")

Prowl creates a git worktree: a second checkout of the same repository, on its own branch, in its own folder. A terminal opens in it. Two agents in two worktrees never edit the same files.

## 3. Start an agent

Click **Agents** in the toolbar. Prowl has made a [profile](/manual/agent-profiles/) for every agent CLI it found, so the menu lists them. Choose one, and the agent starts in a new tab of this worktree (or a split, if the profile says so). The play button next to **Agents** starts the recommended profile in one click.

Typing `claude` or `codex` yourself works just as well. Prowl recognizes the agent either way.

Give it a task, for example: *"Find why login times out after 30 seconds and fix it, with a test."*

## 4. Start a second one

Press `⌘N` again for a second worktree, say `feature/export-csv`, start an agent there, and give it a different task. Now two agents work in parallel, each on its own branch.

## 5. Watch them

Press `⌘⌥P` to open **Active Agents** at the bottom of the sidebar. It lists every agent with its state:

| State | Meaning |
| --- | --- |
| **Blocked** | Waiting for you, usually at a permission prompt. Go here first. |
| **Done** | Finished a turn you have not looked at yet. |
| **Working** | Busy. Leave it alone. |
| **Idle** | Nothing to do, and you have seen it. |

Click a row to jump to that agent's pane, or press `⌥⌃↓` and `⌥⌃↑` to walk the list. When an agent finishes or needs you while you are in another app, Prowl can [notify you](/manual/notifications/), and [Agent Island](/manual/agent-island/) can keep the states at the top of your screen.

## 6. Answer the one that is blocked

When a row turns **Blocked**, click it. Prowl brings the agent's pane forward, and you answer its prompt as in any terminal. The row goes back to **Working**.

## 7. See both at once

Press `⌘⌥↩` for **Canvas**: every tab becomes a live terminal card on one board. Click a card to type into it. `⌘`-click another card to add it to the selection, and whatever you type goes to every selected card. That is broadcast: one *"run the tests and commit"* for the whole fleet. Press `⌘⌥↩` again to go back.

## 8. Review the work

Select a worktree and press `⌘⇧Y` (**Show Diff**) to see everything its agent changed. When you are happy, push and open a pull request as you normally would, or ask the agent to.

With [`gh`](https://cli.github.com) signed in, the worktree row shows the pull request and its checks. From `⌘P` you can re-run failed jobs, copy the CI failure logs for the agent to fix, or merge.

## 9. Clean up

Right-click a finished worktree and choose **Archive Worktree** to hide it, or **Delete Worktree** to remove its folder (and, if you want, its branch). Once a repository has many, **Clean Up Merged Worktrees…** in its header does it in one go.

## Where next

- [Concepts](/manual/concepts/): the words the rest of the manual uses.
- [Agent Profiles](/manual/agent-profiles/): set model, effort and mode once per agent, and launch with one click.
- [Workflows](/manual/workflows/): have a second agent review the first one's work in a loop.
- [Keyboard shortcuts](/manual/reference/shortcuts/): everything above, without the mouse.
