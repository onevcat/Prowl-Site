---
title: Agent Island
description: Your agents at the top of the screen, around the notch or floating on the menu bar, so a blocked or finished agent is visible while you work in another app.
keywords: [agent island, notch, dynamic island, menu bar, floating bar, roster, blocked, done, display, monitor, silent opacity, global shortcut]
related: [active-agents, agent-states, notifications, reference/shortcuts]
sources:
  - docs/components/agent-island.md
  - App/Sources/Features/Settings/Views/AgentIslandSettingsSection.swift
---

Agent Island puts the [Active Agents](/manual/active-agents/) list at the top of one display. Write in your editor, read in your browser: when an agent stops for you, the island says so, without bringing Prowl forward.

![Agent Island: state counts on the left of the bar, agent icons on the right, and a Blocked card and a Done card below it](/images/shots/agent-island.webp "Counts on one side, agents on the other, and a card for each agent that needs you.")

It is off by default. Turn it on in **Settings → Agents → Display → Show Agent Island**, with the button at the top right of the Active Agents panel, or with `⌘⌥⇧P`.

## What it shows

- **On a notched Mac** the island merges with the notch, as tall as the menu bar. The left wing counts agents per state (blocked, done, working, idle; empty states are left out), the right wing shows up to three agent icons and `+N`.
- **On other displays** it is a bar of the same content floating over the menu bar, centred. Hover to reveal a grip and drag it sideways; Prowl remembers the position per display.

Under the bar, a **Blocked** or **Done** card appears for each agent that needs you: Blocked first, newest first, up to six, then `+N`. A Blocked card goes when the agent moves on; a Done card goes when you have looked at that agent. Cards cannot be dismissed, by design: the island shows what is true, not a to-do list.

Working agents get no card. They are counted, and that is all they need.

## The roster

![The Agent Island roster: four agents with their projects and states, numbered 1 to 4, and a keyboard legend at the bottom](/images/shots/agent-island-roster.webp "The roster. Numbers open a row; the arrows and j, k move.")

Click the bar, or press the island shortcut, to open the full list: the same rows, order and right-click menu as Active Agents, nine per page. Clicking it does not bring Prowl forward until you choose an agent.

| Key | Action |
| --- | --- |
| `↑` `↓` or `k` `j` | Move the highlight |
| `←` `→` or `h` `l` | Previous or next page |
| `↩` or `Space` | Open the highlighted agent |
| `1` … `9` | Open that row on this page |
| `Esc`, or click outside | Close the roster |

Click a card or a row and Prowl comes forward with that agent's pane focused. **Open Prowl** in the roster's header brings the window forward without changing the selection; the gear opens the island's settings.

## Shortcuts

- **Show/Hide Agent Island**, `⌘⌥⇧P`, turns the island on and off, also from other apps.
- **Toggle Agent Island** opens and closes the roster like a hot window. It ships **unassigned**, so it does not take a chord another app uses. Set one in **Settings → Agents → Display** or **Settings → Shortcuts**. It works globally only while the island is on and Prowl is in the background; while it does, the app in front cannot use that chord.

## Settings

In **Settings → Agents → Display → Agent Island**:

| Setting | Effect |
| --- | --- |
| **Show Agent Island** | On or off. |
| **Only show when agents are running** | Hide the bar while there are no agents. Otherwise an empty bar shows the Prowl icon. |
| **Monitor** | **Automatic** follows the display with Prowl's main window, then a notched display, then the main display. Or pin one display. There is only ever one island. |
| **Silent Opacity** | Floating bar only: it fades to this opacity (35% by default) three seconds after the pointer leaves, unless there is a card or the roster is open. |
| **Floating Positions** | Reset the dragged positions. |

With Reduce Motion on, the island fades instead of sliding, and the state rings keep their colour without turning.

## Limits

The island only takes you to an agent. It cannot approve a permission or type into a pane: you answer in the pane itself.

> [!WARNING]
> On a notched display, the wings cover about 120 points of menu bar on each side of the notch while there are agents. If an app's menu or a status item sits under a wing, press `⌘⌥⇧P` to hide the island, click it, and press `⌘⌥⇧P` again.
