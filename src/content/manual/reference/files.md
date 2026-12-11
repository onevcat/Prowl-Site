---
title: Files & Environment
description: Every file and folder Prowl reads or writes, the environment variables it sets in each pane, and the ones you can set to change how it behaves.
keywords: [files, folders, paths, ~/.prowl, settings.json, global.user.json, socket, cli.sock, environment variables, PROWL_PANE_ID, PROWL_CLI_SOCKET, PROWL_WORKTREE_PATH, TERM_PROGRAM, handoff, workflow runs, uninstall]
related: [reference/settings, reference/cli, for-agents, troubleshooting]
sources:
  - docs/components/settings.md
  - docs/components/cli.md
  - docs/components/terminal.md
  - docs/components/workflows.md
  - docs/components/remote-folders.md
  - docs/components/repositories-and-worktrees.md
---

## In your home folder

Everything Prowl keeps about you lives in `~/.prowl/`. It is plain files: back it up, keep parts of it in your dotfiles, or delete it to start fresh.

| Path | What it is |
| --- | --- |
| `~/.prowl/settings.json` | App-wide settings and your shortcut changes |
| `~/.prowl/global.user.json` | Custom commands, agent profiles and their environment variables (readable only by you), workflow preferences |
| `~/.prowl/sidebar-layout.json` | Sidebar groups and order |
| `~/.prowl/group-icons/` | Icons you gave to sidebar groups |
| `~/.prowl/repo/<name>-<hash>/` | One repository's `prowl.json` (settings) and `prowl.user.json` (its commands, default profile) |
| `~/.prowl/agent-profiles/<id>/` | The home of a profile with a dedicated home: its own login, skills and history |
| `~/.prowl/workflows/` | Your personal workflows |
| `~/.prowl/logs/workflow-runs/` | Workflow run history, cleaned up three days after each run |

Outside `~/.prowl/`:

| Path | What it is |
| --- | --- |
| `~/Library/Application Support/com.onevcat.prowl/cli.sock` | The socket the `prowl` command talks to |
| `/usr/local/bin/prowl` | The CLI, a link into the app |
| `~/.config/ghostty/config` | Your Ghostty config, shared with Ghostty (unless you chose a file of your own) |
| Your agents' skill folders | Links to Prowl's skills, if you installed them. See [Supported agents](/manual/reference/agents/#skill-folders). |

## In your repositories

| Path | What it is |
| --- | --- |
| `.prowl/workflows/` | Workflows shared with everyone who clones the repository |
| `.prowl/handoff/` | Briefings saved by the Handoff workflow. Prowl adds a `.gitignore` for it. |
| `.prowl/workspace.json` | In a [workspace](/manual/workspaces/) folder: its repositories and branches |

Prowl writes nothing else into your repositories, and it never changes your agents' own configuration.

## Variables in every pane

| Variable | Value |
| --- | --- |
| `PROWL_PANE_ID` | This pane's ID, the same as `pane.id` in `prowl list --json` |
| `LC_PROWL_PANE` | The same ID, under a name `ssh` forwards; used for [remote agents](/manual/agent-states/#remote-agents-over-ssh). Do not use it yourself. |
| `PROWL_WORKTREE_PATH` | The worktree the pane belongs to |
| `PROWL_ROOT_PATH` | The repository's main folder |
| `TERM_PROGRAM` | `prowl` (with `TERM_PROGRAM_VERSION`), so a script can tell it runs in Prowl. `TERM` stays `xterm-ghostty`. |
| `PROWL_DISPATCH_ID` | Only in an agent launched with a task |
| `PROWL_WORKFLOW_TOKEN` | Only in an agent taking part in a workflow |

## Variables you can set

| Variable | Effect |
| --- | --- |
| `PROWL_CLI_SOCKET` | Use another socket path. Set it for both Prowl and `prowl`; with it set, `prowl open` does not launch the app. |
| `PROWL_SKILLS_DIR` | Install skills from this folder instead of the app's. |
| `PROWL_REMOTE_AGENT_DETECTION` | `0` turns off agent detection over SSH without asking; any other value turns it on. |
| `PROWL_REMOTE_FOLDERS` | `0` hides [remote projects](/manual/remote-projects/). |
| `PROWL_WORKFLOW_UI` | `0` hides workflows from the interface. The CLI keeps working. |

The last three belong to the app, not the command. Set them when you start Prowl, for example `open -a Prowl --env PROWL_WORKFLOW_UI=0`.
