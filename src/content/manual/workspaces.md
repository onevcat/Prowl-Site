---
title: Workspaces
description: Gather several repositories in one folder, so one agent can change an app, its API and a shared package in a single task.
keywords: [workspace, multi-repo, monorepo, several repositories, workspace.json, link, symlink, edit workspace]
related: [projects, workflows, diff]
sources:
  - docs/components/workspaces.md
---

Some tasks cross repositories: a new API field, the client that uses it, and the shared types between them. A workspace is a folder that holds all of them, so one agent, started at the top, sees and edits every one.

```text
checkout-flow/
├─ .prowl/workspace.json   which repositories, which branches, and what each is for
├─ app/
├─ api/
└─ shared-package/
```

## Create one

**Add…** at the top of the sidebar → **Add Workspace**, or the command palette → **New Workspace**.

1. Give it a **Title**, and optionally a **Description** and **Task Links** (issue URLs or keys). The folder name follows the title until you change it.
2. **Add Repository…** for each repository. Pick its source:
   - **Opened in Prowl**, a **Local Folder**, or a **Remote URL** to clone.
3. Choose how it appears in the workspace:

   | Checkout | What Prowl does | Use it when |
   | --- | --- | --- |
   | **Link** | A symbolic link to the repository as it is on disk. | You want the live checkout you already work in. |
   | **New Branch** | A new git worktree on a new branch from the base you pick. The source checkout is untouched. | The usual choice: an isolated branch for this task. |
   | **Existing Branch** | A worktree on a branch that already exists. | Continuing earlier work. |

   Give each repository a **Role**, such as `app`, `backend` or `docs`. Agents read it.
4. **Create.** Prowl clones, creates worktrees, writes `.prowl/workspace.json`, and opens the workspace. **Cancel** while it runs undoes everything it made.

## Work in it

The workspace's terminal starts in the workspace folder, so an agent there can run `git -C api status` or edit `app/` and `shared-package/` in one go. Point the agent at `.prowl/workspace.json`: it says which repositories are in scope and what each one is for.

The workspace row expands into its repositories. Each shows its branch, change counts and pull request. Clicking one opens a tab in that repository's folder. Diffs are per repository: click a repository's `+N −M`, or select it and press `⌘⇧Y`.

## Change it later

Right-click the workspace → **Edit Workspace…** (also in the command palette and in the Worktrees menu). Change the title or description, rename repositories, reorder them, add new ones, or mark some for removal. Nothing happens until **Save**. Removing a repository keeps its folder unless you tick **Also delete the folder inside the workspace**; for a worktree, you can also delete its branch in the source repository.

You can also edit `.prowl/workspace.json` by hand. Prowl reads it again on the next reload and keeps fields it does not know, so other tools can store their own.

## Remove it

**Remove Repository** on the workspace takes it out of Prowl and leaves everything on disk. Tick **Also delete the workspace folder and its worktrees** to also remove the worktrees it created (and, if you choose, their branches) and the folder. Linked repositories are never touched, and protected branches such as `main` are never deleted.

## The metadata file

```json
{
  "schema_version": "prowl.workspace.v1",
  "title": "Checkout Flow",
  "description": "Update app UI, API contract, and shared package together.",
  "task_links": ["https://github.com/acme/app/issues/123"],
  "repositories": [
    { "name": "App", "role": "macOS app", "path": "app",
      "source_kind": "local_repository", "source_location": "/Users/me/src/app",
      "branch_name": "feature/checkout-flow" },
    { "name": "API", "role": "backend", "path": "api",
      "source_kind": "remote", "source_location": "git@github.com:acme/api.git",
      "base_ref": "main" }
  ]
}
```

| Field | Meaning |
| --- | --- |
| `title`, `description`, `task_links` | Shown in the app, and read by agents. |
| `repositories[].path` | Folder inside the workspace (or an absolute path). |
| `repositories[].role` | A short label for the repository's part in the task. |
| `repositories[].source_kind` | `existing_path`, `local_repository`, `remote`, or `bare_repository`. |
| `repositories[].branch_name`, `base_ref` | The branch for this task, and what it started from. |

Workspaces are local only: they are not available in [remote projects](/manual/remote-projects/).
