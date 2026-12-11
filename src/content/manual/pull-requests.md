---
title: Pull Requests
description: Each worktree's pull request and CI right in the sidebar. Merge, mark ready, re-run failed jobs and hand CI logs back to an agent, all through your own gh login.
keywords: [github, pull request, pr, ci, checks, merge, mark ready, re-run failed jobs, ci failure logs, merge queue, gh, rate limit, account]
related: [diff, projects, command-palette, troubleshooting]
sources:
  - docs/components/github-pull-requests.md
---

For repositories on GitHub, Prowl finds the pull request for each worktree's branch and keeps an eye on it: its state, its review, its checks. You see at a glance which agent's work is green, and act on it without a browser.

Prowl works through the [GitHub CLI](https://cli.github.com) (`gh`) and your existing `gh auth login`. It never sees or stores a token.

## What you see

- A **PR #N** tag on the worktree's sidebar row, coloured by state: open, draft, merged, closed, or **Queued** in a merge queue.
- In the toolbar, for the selected worktree, the checks: how many passed, failed or are still running, and each one with its link. A merge queue shows the position and time left.
- What stands between the pull request and merging, in order: conflicts, changes requested, failed checks.

Right-click a row → **Open Pull Request** (or `⌘⌃G`) opens it in the browser. With no pull request, the same item opens the repository.

A pull request opened elsewhere shows up within five minutes, or at once when you select its worktree. Forks work: Prowl checks `origin`, then `upstream`, then your other remotes.

## Act on it

With the worktree selected, press `⌘P`:

| Action | When |
| --- | --- |
| **Open Pull Request on GitHub** | Always |
| **Mark PR Ready for Review** | A draft |
| **Merge PR** | Nothing blocks it. Uses your merge strategy: merge, squash or rebase. |
| **Close PR** | Open |
| **Copy CI Failure Logs** | A check failed |
| **Copy failing job URL**, **Open Failing Check Details** | A check failed |
| **Re-run Failed Jobs** | A check failed |

> [!TIP]
> The loop that pays off: **Copy CI Failure Logs**, paste into the agent that wrote the code, let it fix, then **Re-run Failed Jobs**. The [Review Loop workflow](/manual/workflows/) and the [CLI](/manual/cli/) can do the same unattended.

## Settings

- **Settings → GitHub → Enable GitHub integration** turns it all on or off. The page also lists every `gh` account and host you are signed in to.
- **Settings → GitHub → Merge strategy** is the default for **Merge PR**.
- Per repository, under **Repo Settings → Diffs & Pull Requests**: **Fetch pull request state** (turn it off for very large repositories), a **Merge strategy** of its own, and a **GitHub identity** for a repository that needs a different `gh` login. Prowl switches to that account for the repository and back afterwards.

## Kind to your rate limit

Your `gh` account is usually shared with your agents and other tools, so Prowl asks sparingly: the selected repository every 30 seconds, others in a slower background sweep, one query at a time per account, and settled pull requests less often.

If GitHub says to slow down, Prowl waits as long as GitHub asks and shows **GitHub rate-limited, retrying at *HH:MM*** in the toolbar. Click it to see which request was refused and why, or **Retry Now**.

If pull requests do not appear at all, see [Troubleshooting](/manual/troubleshooting/#pull-requests-do-not-appear).
