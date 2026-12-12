---
title: Settings
description: A map of the Settings window. What each page controls, the per-repository settings, and where Prowl stores them.
keywords: [settings, preferences, ⌘comma, general, notifications, shortcuts, worktree, updates, github, commands, remote mirror, advanced, agents, display, profiles, cli & skills, workflows, repo settings, settings.json]
related: [reference/files, reference/shortcuts, custom-commands, projects]
sources:
  - docs/components/settings.md
  - docs/reference/settings-fields.md
  - App/Sources/Features/Settings/Views/SettingsView.swift
  - App/Sources/Features/Settings/Views/AppearanceSettingsView.swift
  - App/Sources/Features/Settings/Views/WorktreeSettingsView.swift
  - App/Sources/Features/Settings/Views/RepositorySettingsView.swift
---

Open Settings with `⌘,`. The sidebar has the app-wide pages, an **Agents** group, and one entry per repository.

![The Settings window with its sidebar of sections](/images/shots/settings.webp "Settings. App-wide pages, the Agents group, and your repositories.")

## App-wide

| Page | What is in it |
| --- | --- |
| **General** | Language. **Appearance** (light, dark, system). **Terminal Config**: share Ghostty's config or use a file of your own. **Window Tint**: tint the toolbar and Shelf spines with the project's colour. **Repository Icons**. **Splits**: dim the unfocused ones. **Default Views**: the view Prowl opens in, and Canvas's first layout. **Terminal Layout**: restore tabs and splits at launch. **Default Editor** for **Open**. **Diff Tool** and sidebar change counts. **Quit** confirmation. |
| **Notifications** | Bell, sound, muting for the active pane, Dock badge and bounce, system banners, long-command notifications. See [Notifications](/manual/notifications/#settings). |
| **Shortcuts** | Remap any app shortcut. See [Keyboard Shortcuts](/manual/reference/shortcuts/). |
| **Worktree** | **Creation**: default folder for new worktrees, ask for the branch name, fetch first. **Cleanup**: what to do when a pull request is merged (nothing, archive or delete), auto-delete archived worktrees, delete the local branch too. **Copy Defaults**: copy ignored or untracked files into new worktrees. |
| **Updates** | Automatic updates, and **Check for Updates Now**. |
| **GitHub** | Turn the integration on or off, your `gh` accounts, the default merge strategy, rate-limit details. See [Pull Requests](/manual/pull-requests/#settings). |
| **Commands** | Custom commands for every repository. See [Custom Commands](/manual/custom-commands/). |
| **Remote Mirror** | Turn on Remote Mirror, the listener, paired devices, phone notifications, other Macs. See [Prowl Mirror](/manual/mirror/). |
| **Advanced** | Anonymous analytics and crash reports (each needs a restart). |

## Agents

| Page | What is in it |
| --- | --- |
| **Display** | The Active Agents panel, the Agent Island, and **Detect agents in SSH sessions**. See [Active Agents](/manual/active-agents/#settings) and [Agent Island](/manual/agent-island/#settings). |
| **Profiles** | Your agent profiles and their editor. See [Agent Profiles](/manual/agent-profiles/). |
| **CLI & Skills** | Install the `prowl` command, the socket and whether Prowl is listening, and the bundled skills with **Install**, **Remove**, **Replace** or **Repair** for each agent folder. See [The prowl CLI](/manual/cli/). |
| **Workflows** | Built-in and personal workflows, **New Workflow…**, **Create with Agent…**, run history. See [Workflows](/manual/workflows/#settings). |

## Per repository

Select a repository in the Settings sidebar, or right-click it in the main sidebar → **Repo Settings**:

| Section | What is in it |
| --- | --- |
| **Display** | Name, icon and colour. |
| **Worktree** | **Branch new worktrees from** (the base branch), the folder for new worktrees, and whether to copy ignored or untracked files. Each can follow the app-wide default. |
| **Diffs & Pull Requests** | **Observe line diffs automatically**, **Fetch pull request state**, **GitHub identity**, **Merge strategy**. |
| **Agents** | The **Default Agent Profile** for this repository. |
| **Workflows** | The workflows in this repository's `.prowl/workflows/`. |
| **Environment Variables** | Exported to all the scripts below. |
| **Setup Script**, **Archive Script**, **Run Script** | See [Custom Commands & Scripts](/manual/custom-commands/). |
| **Custom Commands** | This repository's own commands, and which app-wide ones appear here. |

A [workspace](/manual/workspaces/) has its own section here too.

Most per-repository settings start as "use the default": change the app-wide value and they follow, until you set one.

## Where it is stored

| File | Holds |
| --- | --- |
| `~/.prowl/settings.json` | App-wide settings and your shortcut changes |
| `~/.prowl/global.user.json` | Custom commands, agent profiles (with their environment variables), workflow preferences |
| `~/.prowl/repo/<name>-<hash>/prowl.json` | One repository's settings |
| `~/.prowl/repo/<name>-<hash>/prowl.user.json` | One repository's custom commands and default profile |

They are plain JSON, so you can keep them in your dotfiles. [Files & environment](/manual/reference/files/) lists everything else Prowl writes.
