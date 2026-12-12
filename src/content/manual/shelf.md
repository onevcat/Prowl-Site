---
title: Shelf
description: Projects as book spines on the side of the window. Flip through every agent from the keyboard, one at a time, without losing your place.
keywords: [shelf, book, spine, vertical tabs, flip, cycle books, cycle tabs, triage, keyboard]
related: [canvas, concepts, active-agents, reference/shortcuts]
sources:
  - docs/components/shelf.md
  - docs/components/view-modes.md
---

Shelf stands each open worktree (or plain folder) up as a book spine at the side of the window, so a repository with three worktrees is three books. The open book's terminal fills the middle; every spine shows its tabs as small slots, with a marker for each agent's state. Books near the open one are bright, far ones fade, so you always know where you are.

![Shelf: thin coloured spines on the left, each with tab slots, and the open project's terminal filling the window](/images/shots/shelf.webp "Shelf. One book open, the rest within a keystroke.")

Open and close it with `⌘⇧↩`, or choose **Shelf** in the toolbar's view switcher.

## Flip through from the keyboard

| Do | Keys |
| --- | --- |
| Next book (worktree) | `⌘⌃→` |
| Previous book | `⌘⌃←` |
| Book 1 to 9 | `⌥⌃1` … `⌥⌃9` |
| Next tab in the open book | `⌘⌃↓` |
| Previous tab | `⌘⌃↑` |
| Tab 1 to 9 | `⌘1` … `⌘9` |

Left and right move between worktrees; up and down move between that worktree's tabs. With six agents running, that is triage at one key per agent. Hold `⌘` to see `1…9` on the open book's tabs.

On a trackpad, hold `⌘` and swipe with two fingers: sideways for books, up and down for tabs. Without `⌘`, scrolling stays in the terminal.

## With the mouse

- Click a spine to open that book; click a tab slot to go to that tab.
- A slot with an agent marker takes you straight to the agent's pane.
- **+** at the bottom of a spine adds a tab. The open spine also has buttons to split right and down.
- Right-click a tab slot to rename, change its icon or close it; right-click a spine's header for **Repo Settings** or to close the whole book.

## Reading the spines

- **Agent markers** on tab slots use the [state](/manual/agent-states/) colours; a Blocked agent shows first when a tab holds several. Turn them off in **Settings → Agents → Display → Show agent status in Shelf tabs**.
- **Orange** on a slot, and a dot on the spine, mean an unread [notification](/manual/notifications/).
- Spines take the project's colour when it has one. **Settings → General → Window Tint** decides how spines without one look.

> [!NOTE]
> Shelf needs at least one open project or folder. Closing a book's last tab takes the book off the shelf.
