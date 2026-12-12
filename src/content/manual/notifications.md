---
title: Notifications
description: How Prowl tells you an agent finished or needs you (banners, the bell, unread marks, the Dock) and how to make it quieter.
keywords: [notification, bell, unread, banner, sound, dock badge, dock bounce, command finished, mute, jump to latest unread, alert]
related: [agent-states, agent-island, active-agents, reference/settings]
sources:
  - docs/components/notifications.md
  - App/Sources/Features/Settings/Views/NotificationsSettingsView.swift
---

Agents and terminal programs ring the bell or send a notification when they finish or need you. Prowl turns that into something you can see from anywhere: a banner, a mark on the right worktree, a badge on the Dock. So you can leave, and come back exactly when you are needed.

## Where you see it

- **Banner and sound**: a macOS notification. Click it to go to the pane.
- **Sidebar**: an orange bell beside the worktree.
- **Toolbar**: the bell next to **Agents** shows the unread count; open it for the list.
- **Shelf**: the tab is highlighted and the spine gets a dot.
- **Canvas**: the card's title bar turns orange.
- **Dock**: an optional badge with the number of worktrees with unread news, and an optional bounce.

Unread clears when you go to that worktree or pane. **Jump to Latest Unread**, `⌘⌥U`, takes you to the newest one.

> [!NOTE]
> Notifications are messages a program sent. [Agent states](/manual/agent-states/) are what Prowl sees on screen. They usually agree. The unread marks are not an inbox: once you have looked, they are gone.

## Long commands

Prowl can also tell you when any command finishes after a long run: a build, a test suite. It does so only when the command took longer than the threshold (10 seconds by default), you did not stop it yourself (`⌃C`), and you have not typed in that pane in the last few seconds.

## Settings

**Settings → Notifications**:

| Setting | Effect |
| --- | --- |
| **Show bell icon next to worktree** | The bell in the sidebar, the toolbar and Shelf. |
| **Play notification sound** | **Never**, a macOS sound, or Prowl Classic (default). Plays only when system notifications are off; a banner has its own sound. |
| **Mute notifications for the active pane** | No banner, sound or bounce for the pane you are already looking at. On by default. |
| **Move notified worktree to top** | Move the worktree with news to the top of its group. |
| **Bounce dock icon** | Off, once, or until you come back. |
| **System notifications** | macOS banners. |
| **Show notification badge on dock icon** | The count on the Dock icon. Needs notification permission and "Badge app icon" in System Settings. |
| **Notify when long-running commands finish** | With its **Duration threshold**. |

The [Agent Island](/manual/agent-island/) shows the same news without interrupting, and [Prowl Mirror](/manual/mirror/) can send it to your phone.
