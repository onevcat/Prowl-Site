---
title: Diff
description: See what an agent changed before you commit it, and what your branch would bring to a pull request. Built-in viewer, or Hunk, FileMerge, Kaleidoscope or your own tool.
keywords: [diff, review, changes, uncommitted, outgoing changes, ⌘⇧Y, ⌘⌥⇧Y, base branch, split, unified, hunk, filemerge, kaleidoscope, line badges]
related: [pull-requests, projects, custom-commands]
sources:
  - docs/components/diff-view.md
---

An agent says it is done. Before you believe it, look. The diff window shows every file the agent touched in this worktree, compared with the last commit, new files included.

![The diff window: a list of changed files with M and A badges on the left, a side-by-side diff on the right](/images/shots/diff.webp "Show Diff. What changed since the last commit.")

## Two questions, one window

| Window | Answers | Open with |
| --- | --- | --- |
| **Show Diff** (Uncommitted) | What is changed and not yet committed? Working folder against `HEAD`, untracked files included. | `⌘⇧Y`, or the `+12 −3` badge on a sidebar row |
| **Outgoing Changes** | What would a pull request from this branch bring? Committed work only, against the base. | `⌘⌥⇧Y` |

Switch between them with **Uncommitted | Outgoing** in the window's toolbar. Both are also in the command palette and in a worktree's right-click menu.

**The base** for Outgoing Changes is shown in the title, for example `vs origin/main · pull request base`. Prowl takes the first of these that exists: the open pull request's target branch, the repository's **Branch new worktrees from** setting, then the default branch. If one exists but cannot be read (say the pull request's base was never fetched), you get an error that says so, not a quiet guess.

## Reading it

- The file list marks each file **M** modified, **A** added, **D** deleted, **R** renamed or **C** copied.
- Side-by-side or unified: the picker in the toolbar.
- The window refreshes whenever you come back to it, so you can leave it open while the agent works. `⌘W` closes it.

The `+N −N` badges on sidebar rows come from the same place. Turn them off globally in **Settings → General → Diff Tool → Show change counts in the sidebar**, or for one large repository with **Observe line diffs automatically** in its Repo Settings.

## Use your own diff tool

**Settings → General → Diff Tool** chooses what **Show Diff** opens:

- **Built-in**: the window above.
- **Hunk**: runs `hunk diff` in a new Prowl tab.
- **FileMerge** or **Kaleidoscope**: opens the tool on two snapshot folders, before and after.
- **Custom Command**: your own command, with `{leftPath}`, `{rightPath}`, `{worktreePath}`, `{repoPath}` and `{branch}`.

Tools that are not installed appear greyed out. Outgoing Changes always uses the built-in window.

> [!NOTE]
> Diff needs Git, so plain folders have none. In a [workspace](/manual/workspaces/), each repository inside has its own.
