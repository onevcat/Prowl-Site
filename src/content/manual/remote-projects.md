---
title: Remote projects
description: Open a repository on another machine over SSH, run its terminals, scripts and agents there, and see those agents next to your local ones. Plus agents you start in any ssh session.
keywords: [ssh, remote, host, server, devbox, vm, gpu, remote folder, remote agent, tmux, consent, side channel]
related: [projects, agent-states, active-agents, troubleshooting]
sources:
  - docs/components/remote-folders.md
  - docs/components/agent-detection.md
---

Some work has to run where the code, the data or the hardware is: a build box, a GPU server, a dev VM. Prowl reaches it with your own `ssh` and installs nothing there.

There are two ways in:

- **Remote projects**: a folder on the host as a project in your sidebar. Its tabs, splits, scripts and agents run on the host.
- **Agents in any `ssh` session**: type `ssh devbox` in a pane, start an agent, and Prowl detects it anyway.

![Prowl with a remote project on the host mini: Active Agents lists local agents next to remote agents labelled mini](/images/shots/remote-projects-1200.webp "A remote project on the host mini. Its agents appear in Active Agents next to the local ones, labelled with the host.")

## Before you start

Prowl signs in **without prompts**, so the host must accept a key: one from `~/.ssh/config`, or from your SSH agent. A key with a passphrase works when the agent or the macOS keychain holds it (`AddKeysToAgent yes`, `UseKeychain yes`). Hosts that ask for a password or a one-time code are not supported yet; install a key first, for example with `ssh-copy-id`.

Aliases, users, ports and `ProxyJump` from your SSH config all work.

## Add a remote project

**File → Add Remote Project…**, **Add Remote Project** in the sidebar's **Add…** panel, or the command palette.

1. Choose a host you used before, or type a new one: `host`, `user@host`, or an alias.
2. Type the folder's path on the host, or click **Browse…** to pick it. Git repositories carry a branch mark.
3. Prowl connects, resolves the real path, checks for git, and adds the project. A globe after its name marks it as remote.

Adding a folder is your consent to connect to that host. Prowl keeps one background SSH connection to it for git state, agent detection and terminal setup. The toolbar shows whether it is **Connected**.

## Work in it

- **A tab is a login shell on the host**, in the project's folder. Your startup files load as in any login.
- **A split** starts where its neighbor pane is on the host.
- **Worktrees** of a remote repository list and work as they do locally, so one branch per agent works there too.
- **Setup scripts, the run script and custom commands** run on the host, as the first command of a new remote pane. Their exit status drives close-on-success and notifications.
- **After a restart**, tabs and splits reconnect where they were, with a fresh shell. Running programs do not restart.
- **An unreachable host** never blocks your local work. Its project says why, and Prowl retries on its own. If the host's SSH settings now point somewhere else, Prowl pauses the project and asks before it reconnects (**Rebind Host**).

Not available in remote projects yet: diffs, opening in Finder or an editor, workspaces, archive scripts, launching from Agent Profiles, workflows, and custom commands that type into the focused pane.

## Agents in any ssh session

Already live in `ssh`? Start an agent there as usual. The first time Prowl sees an `ssh` it can read, the toolbar asks **Detect agents on *host*?**:

- **Turn On**: Prowl opens its own, separate SSH connection to the same host and runs a read-only check about once a second while an agent is listed. Your session is not touched.
- **Not Now** asks again after a restart; **Turn Off** stops asking.

![The toolbar asking whether to detect agents on the host mini](/images/shots/remote-consent.webp "The first ssh to a host asks before Prowl opens its own connection.")

Prowl follows `tmux` to its active pane, too. A remote agent shows in [Active Agents](/manual/active-agents/) and [Agent Island](/manual/agent-island/) with `user@host`; its tab shows a network glyph, and its pane shows `user@host` in the corner for a few seconds. Remote projects never ask, because adding the project already agreed.

## Remote agents over SSH

How the remote states behave, and when they are uncertain:

- If the host has not confirmed an agent for 10 seconds, its row keeps the last state in grey, with **Last seen … ago**.
- A grey **Unknown** pill means the host sees the agent, but nothing tells its state.
- A yellow warning glyph on the pane means Prowl cannot read the agents in it; hover it for the reason.
- `scp`, `sftp`, `rsync` and Git's own `ssh` are transport, not sessions: they never ask or start detection.

**Settings → Agents → Display → Detect agents in SSH sessions** holds your answer. The environment variable `PROWL_REMOTE_AGENT_DETECTION=0` turns detection off everywhere, which also stops remote projects from loading.

## From the CLI

- `prowl list` gives a remote worktree a `host` object, and its paths are paths on the host. Text output shows them as `alias:path`.
- `prowl create tab mini:/srv/app` opens a tab in a remote project.
- `prowl send` waits for the host's shell to report the end of the command; a host without shell integration never reports, so use `--no-wait` there.
