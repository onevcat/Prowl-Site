---
title: Active Agents
description: One live list of every agent in every project, with its state. Click a row to jump straight to that agent's pane.
keywords: [active agents, agents panel, roster, running agents, status list, jump to agent, sort, mark as read, session path, sidebar]
related: [agent-states, agent-island, notifications, cli]
sources:
  - docs/components/active-agents.md
  - App/Sources/Features/Settings/Views/AgentDisplaySettingsView.swift
---

At the bottom of the sidebar, Active Agents lists every agent Prowl has found, in every project, tab and split. It is the answer to "what is running, and who needs me?" without opening anything.

![The Active Agents panel at the bottom of the sidebar: rows for several agents, each with a coloured status pill](/images/shots/active-agents.webp "Active Agents. One row per agent, its state on the right.")

Show or hide it with `⌘⌥P`, the button in the sidebar footer, or **Toggle Active Agents Panel** in the command palette. Drag its top edge to resize it.

## A row

Each row shows the agent's icon, its name and the project, then the pane's title or branch, and a pill with its [state](/manual/agent-states/): **Working**, **Blocked**, **Done** or **Idle**.

- An agent started from a [profile](/manual/agent-profiles/) shows the profile's name.
- An agent taking part in a [workflow](/manual/workflows/) shows `in <workflow> · <role>` while the run lasts.
- An agent on an SSH host shows `user@host`. If the host stops answering, the pill turns grey and "Last seen … ago" appears.

## Use it

- **Click a row** to go to that agent: its project, tab and pane are selected and Prowl comes to the front. A **Done** row becomes **Idle**.
- `⌥⌃↓` and `⌥⌃↑` move to the next and previous agent, in the list's order, from anywhere in Prowl.
- **Right-click a row** for:
  - **Run Workflow ▸**: start a workflow with this agent as its `current` agent.
  - **Mark as Read**: clear its unread notifications without going there.
  - **Copy Path** and **Reveal in Finder**: the agent's working folder.
  - **Copy Session Path** and **Reveal Session in Finder**: the agent's own session log, such as Claude Code's `.jsonl`, when Prowl has found it.

The button at the top right of the panel turns the [Agent Island](/manual/agent-island/) on and off.

## Settings

**Settings → Agents → Display**, under Active Agents:

| Setting | Effect |
| --- | --- |
| **Show Active Agents panel automatically** | A hidden panel opens as soon as an agent starts or changes. |
| **Sort agents by** | **Start Time** (default), **Project** (one section per project, in sidebar order), or **Status** (Blocked first, then Working, Done, Idle). The island and `⌥⌃↓` use the same order. |
| **Show terminal titles in agent rows** | The second line shows the agent's terminal title instead of the branch. |
| **Show agent names in agent rows** | The agent's name before the project. Turn it off for narrow sidebars. |
| **Show agent status in Shelf tabs** | Status markers on the [Shelf](/manual/shelf/)'s tab icons. |

## From the command line

`prowl agents` prints the same list; `prowl agents --json` gives each agent's `pane.id` to use with `prowl read`, `prowl send` and `prowl focus`. `prowl list` lists every pane, agents or not. See [the prowl CLI](/manual/cli/).

> [!TIP]
> Notifications and Active Agents are two signals. Active Agents shows what Prowl detects on screen; a [notification](/manual/notifications/) is a message a program sent. They usually agree, but not always.
