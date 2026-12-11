# Product screenshots

Assets live in `public/images/shots/`. They are used by the home page (`src/components/Watch.astro`, `Constellation.astro`, `NightShift.astro`) and by the manual (`src/content/manual/`).
The Prowl repository `README.md` also loads several of them by URL
(`https://prowl.cat/images/shots/…`), so do not rename or remove a file without updating
that README.

## How the current set was captured

- App: `Prowl Debug.app` (Debug build of the Prowl commit the manual was checked against), launched with
  `PROWL_DEBUG_DATA_DIRECTORY=<scratch>/pd-data` and `PROWL_CLI_SOCKET=/tmp/pd/cli.sock`, so
  nothing from `~/.prowl` or the release app is involved.
- Scene: shallow clones of Kingfisher (blue, logo icon), Prowl (mint, app icon), MeetCat (yellow,
  app icon) and a small Notes repo (red, tag icon), with extra worktrees
  (`feature/retry-downloader`, `fix/cache-expiry`, `feature/agent-island-roster`,
  `fix/shelf-spine-tint`, `feature/auth`). Repository colours and icons come from
  `repository-appearances.json`, keyed by the `/tmp/…` path Prowl reports (not `/private/tmp`).
  Window tint follows the repository colour; Shelf spines follow it too.
- Agents: Claude Code, Codex and Pi launched from the seeded Agent Profiles through
  `prowl create tab --profile … --prompt -`, so Working / Blocked / Done / Idle all appear.
- Capture: `screencapture -l <windowID>` (window id from `CGWindowListCopyWindowInfo`), cropped to
  the opaque window bounds. Large shots are encoded twice with `cwebp -q 80`, at 2000px and 1200px
  wide (`name.webp` / `name-1200.webp`), and served through `srcset`; small crops are single files. Menus were driven with
  AppleScript (`click menu item "Canvas" of menu "View"`), toolbar buttons with the AX API
  (`AXPress` on the button's identifier, e.g. `agents-toolbar-menu`, `Tile`).

- Remote shots: same isolated Debug instance, plus a remote project on a Mac mini reached through a
  temporary `Host mini` alias in `~/.ssh/config`. The remote repository is a shallow clone of
  QuantumNous/new-api with a `feature/rate-limit` worktree. Remote agents are Codex (asked to reply in
  English); the Blocked state is `codex -a on-request -s read-only` asking to run `go test`. The SSH
  shot starts from `remoteAgentDetection: "undecided"`, so the consent panel appears first.

- Mirror shots (`mirror-*.webp`, used by the night shift): the Prowl Mirror App Store screenshots,
  downloaded with `asc screenshots download`. In `mirror-new-session.webp` the blurred list that
  showed through the sheet under the "Uses the Host Profile's…" line is painted over with the
  sheet's flat colour (31, 31, 31); the line itself is kept.

## Inventory

| File | Shows | Used on |
| --- | --- | --- |
| `hero.webp` | Shelf view with the Prowl book open (mint chrome), Kingfisher / MeetCat / Notes as closed spines, Active Agents with Blocked / Done / Idle | Details intro |
| `canvas.webp` | Canvas, five tiled cards with repository-coloured headers: Claude explaining code, a permission prompt, Codex done, Pi done, a git log | Layout → Canvas |
| `shelf.webp` | Shelf with the Prowl feature book open and a Working / Blocked roster | Layout → Shelf |
| `new-worktree.webp` | New Worktree sheet with an Apple Intelligence branch suggestion over a Claude session; `+26 -0` badge in the sidebar | Layout → Sidebar & worktrees |
| `active-agents.webp` | Active Agents panel crop: Blocked, Done, Idle, Idle with repository colours | Agents → Active Agents |
| `agent-island.webp` | Floating Agent Island bar with state counts and Blocked / Done cells | Agents → Agent Island |
| `agent-island-roster.webp` | Expanded Island roster with 1–4 shortcuts and the keyboard legend | Agents → Agent Island |
| `agents-popover.webp` | Toolbar Agents menu: Run a workflow (Hello World, Handoff) and one launch row per profile | Agents → Agent Profiles |
| `agents-menu.webp` | 400×522 crop of `agents-popover.webp`: the Agents menu down to the first five profiles, with the bottom faded out through the alpha channel | Prowl `README.md` → Agent Profiles |
| `custom-commands.webp` | Toolbar crop: Xcode open button, Run, Build, Check, Test | Automation → Custom Commands |
| `workflow-history.webp` | Workflow History panel over a Handoff run that needs attention | Automation → Agent Workflows |
| `command-palette.webp` | Command Palette filtered by "launch": Launch Agent rows | Fundamentals |
| `diff.webp` | Show Diff window, split view, RetryStrategy.swift | Fundamentals |
| `settings.webp` | Settings window, General page (older neutral scene), cropped to the gallery ratio | Fundamentals |
| `remote-projects.webp` | Remote project `new-api` on host `mini` (purple chrome): a remote Codex at an approval prompt; Active Agents with two local Done agents and two remote agents labelled `mini` (Working, Blocked) | Remote → Remote projects |
| `remote-projects-crop.webp` | 1640px crop of `remote-projects.webp`: sidebar, toolbar host status and the left part of the approval prompt, with the right edge faded out through the alpha channel, so it stays legible at README width | Prowl `README.md` → Reach agents on other machines |
| `remote-browse.webp` | Crop of the Add Remote Project sheet with the host folder browser (branch marks on Git repositories) | Remote → Adding a host |
| `remote-ssh.webp` | A local Kingfisher pane running `ssh` + tmux + Codex on the host; toolbar shows `user@host` and “Agent detection on” | Remote → Agents behind ssh |
| `remote-consent.webp` | Crop of the toolbar consent panel “Detect agents in SSH sessions?” | Remote → Ask first |

## Optional

The set above is complete for the page. Two niceties remain:

- The intro hero was captured while the Debug window was inactive (grey traffic lights) because
  another app had focus during the scripted run. Re-shooting the same Shelf composition with the
  window active would replace `hero.webp`.
- `agents-popover.webp` (and the `agents-menu.webp` crop) predate the built-in Review Loop
  workflow: the Run a workflow section lists a demo Hello World workflow and Handoff. A re-shoot
  should show Review Loop and Handoff, and both files should be replaced together.
