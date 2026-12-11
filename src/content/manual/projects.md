---
title: Projects & worktrees
nav: Projects & worktrees
description: Add repositories to the sidebar, give every task its own git worktree, and archive, delete or clean up worktrees when the work is merged.
keywords: [repository, repo, worktree, branch, sidebar, add repository, clone, new worktree, archive, delete, pin, group, plain folder, base branch, merged, cleanup, open in editor, icon, color, git-wt, wt]
related: [workspaces, remote-projects, custom-commands, diff]
sources:
  - docs/components/repositories-and-worktrees.md
  - docs/reference/settings-fields.md
---

The sidebar lists your projects. A git repository expands into its worktrees, and each worktree is a branch with its own folder, its own terminals, and usually its own agent.

## Add a project

Any of these:

- `⌘⇧O` (**Open Repository**) and choose one or more folders.
- The **Add…** button at the top of the sidebar. It can also clone a repository from a URL, add a [remote project](/manual/remote-projects/), create a [workspace](/manual/workspaces/), or add a group.
- Drag folders onto the sidebar, onto the empty main area, or onto Prowl's Dock icon. Dropping onto a terminal pastes the path instead.

Prowl decides whether each folder is a git repository or a plain folder, and stores the repository's real root, even if you picked a subfolder or a symbolic link. **Remove Repository** in a project's menu only takes it out of Prowl; nothing on disk changes.

## Create a worktree

Press `⌘N` (**New Worktree**), click **+** on the repository's row, or right-click it.

- **Branch name.** Type one, or leave it blank for a generated name such as `bold-cat-523`. On a Mac with Apple Intelligence, Prowl may suggest a name from the repository and your recent terminal activity; click **Use** to take it.
- **Base.** The branch or tag to start from. Set a default per repository in **Repo Settings**.
- **Fetch first.** Fetches the remote before branching, so you start from the latest code.
- **Advanced** (folded away) sets the worktree's folder name and parent folder. By default it lands next to the others, in a folder named after the branch.

Press `↩`. A **Pending** row shows progress while Prowl creates the worktree with its bundled `wt` tool. Then:

- New worktrees can copy files that git ignores (such as `.env`) or untracked files from the source. Turn this on globally in **Settings → Worktree**, or per repository.
- The repository's **setup script** runs in the new worktree, to install dependencies or warm caches. See [Custom commands & scripts](/manual/custom-commands/).

To skip the sheet and create worktrees immediately, turn off the creation prompt in **Settings → Worktree**.

> [!TIP]
> Worktrees made outside Prowl, with `git worktree add` or another tool, show up on their own a few seconds later.

## Move between worktrees

| Action | Keys |
| --- | --- |
| Next / previous worktree | `⌘⌃↓` / `⌘⌃↑` |
| Worktree 1 to 9 | `⌃1` … `⌃9` |
| Back / forward through the ones you visited | `⌘⌥[` / `⌘⌥]` |
| Reveal the current one in the sidebar | `⌘⇧L` |
| Any worktree by name | `⌘P` and type |

Each row shows its branch, line-change counts (`+12 −3`), the pull request when there is one, and agent activity: a turning indicator while an agent works, and a red mark when one is blocked.

## Organize the sidebar

- **Pin** a worktree (hover it, or right-click → **Pin to top**) to keep it above the rest.
- **Drag** repositories and worktrees to reorder them. The order is also the order of `⌃1`–`⌃9`, Shelf, and `prowl list`.
- **Groups** put related repositories under one collapsible header: right-click empty space in the sidebar → **New Group…**, then drag repositories in. A group can have its own color and icon.
- **Long lists collapse.** A repository with many worktrees shows its first three, plus every pinned one, every one with an open tab, and the selected one. **Show N More** reveals the rest.
- **Appearance.** In **Repo Settings**, give a repository an icon and a color. Prowl also picks up an app icon or logo on its own when you add a repository. The color tints the sidebar row, Shelf spines and, if you like, the window.

## Open a worktree in another app

`⌘O` opens the worktree in an editor or tool. By default Prowl chooses by project type: Xcode for a Swift package or Xcode project, Android Studio for Gradle, the matching JetBrains IDE for Go, Rust, Python and others, otherwise your first installed editor (Cursor, Zed, VS Code, …). The **Open** menu in the toolbar picks another app for this repository; **Automatic** returns to choosing by project type.

## Finish a worktree

**Archive** hides a worktree but keeps its folder and branch. Right-click → **Archive Worktree**. If the repository has an **archive script**, it runs first, and a failure stops the archive. `⌘⌃A` lists archived worktrees, where you can restore or delete them. **Settings → Worktree** can delete archived worktrees automatically after a period.

**Delete** removes the worktree's folder. Right-click → **Delete Worktree**, or `⌘⇧⌫`. The dialog can also delete the local branch (with `git branch -d`; if the branch is not merged, Prowl offers to force it). Prowl never deletes `main`, `master`, or the default branch.

**Clean up in bulk.** Once a repository has more than five worktrees, its header offers **Clean Up Merged Worktrees…**. The sheet preselects the ones that are merged, have no uncommitted changes and are not pinned. Archive or delete them together.

> [!WARNING]
> Deleting a worktree deletes its uncommitted changes. Archive instead if you might want them.

## When Git fails

If Git is missing or a repository cannot be read, the project's row says **Git is unavailable** or **Unable to read repository**, with **Copy Details** and **Retry**. Prowl never turns a git project into a plain folder because of an error, and terminals keep running. The most common cause is macOS privacy: see [Troubleshooting](/manual/troubleshooting/#git-is-unavailable-or-unable-to-read-repository).

## Settings that matter here

| Where | Setting |
| --- | --- |
| Settings → Worktree | Prompt on create, fetch before create, default parent folder, copy ignored or untracked files, delete local branches on automatic cleanup, what to do with merged worktrees, auto-delete archived worktrees. |
| Repo Settings | Default base branch and folder, setup, run and archive scripts, custom commands, open-with app, display name, icon, color. |

Every field is in [Settings reference](/manual/reference/settings/).
