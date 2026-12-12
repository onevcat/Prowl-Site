---
title: Keyboard Shortcuts
nav: Shortcuts
description: Every default shortcut in Prowl, grouped by what you are doing. Remap them in Settings → Shortcuts; the command palette always shows your current keys.
keywords: [keyboard, shortcuts, hotkeys, keybindings, remap, cheat sheet, ⌘, command, option, control]
related: [command-palette, terminal, canvas, shelf]
sources:
  - docs/reference/keyboard-shortcuts.md
  - App/Sources/App/AppShortcuts.swift
---

These are the defaults. Change any of them (except Quit) in **Settings → Shortcuts**; choose **Clear** to leave an action without a key. The [command palette](/manual/command-palette/) shows each action with the key it has *now*.

`⌘` Command · `⇧` Shift · `⌥` Option · `⌃` Control · `↩` Return · `⌫` Delete

## Every day

| Action | Keys |
| --- | --- |
| Command palette | `⌘P` |
| New worktree | `⌘N` |
| Open repository… | `⌘⇧O` |
| Run script / stop it | `⌘R` / `⌘.` |
| Show diff | `⌘⇧Y` |
| Show outgoing changes | `⌘⌥⇧Y` |
| Jump to latest unread | `⌘⌥U` |
| Settings | `⌘,` |

## Agents

| Action | Keys |
| --- | --- |
| Toggle Active Agents panel | `⌘⌥P` |
| Next / previous agent | `⌥⌃↓` / `⌥⌃↑` |
| Show / hide Agent Island | `⌘⌥⇧P` |
| Open the Agent Island roster | Unassigned. Set one in Settings → Shortcuts. |

In the island's roster: `↑` `↓` or `k` `j` to move, `←` `→` or `h` `l` to page, `↩` to open, `1` … `9` for a row, `Esc` to close.

## Projects and worktrees

| Action | Keys |
| --- | --- |
| Next / previous worktree | `⌘⌃↓` / `⌘⌃↑` |
| Worktree 1 to 9 | `⌃1` … `⌃9` |
| Back / forward in worktree history | `⌘⌥[` / `⌘⌥]` |
| Open worktree in your editor | `⌘O` |
| Open on GitHub (pull request or repository) | `⌘⌃G` |
| Reveal in sidebar | `⌘⇧L` |
| Rename branch | `⌘⇧M` |
| Refresh worktrees | `⌘⇧R` |
| Archived worktrees | `⌘⌃A` |
| Delete worktree | `⌘⇧⌫` |
| Confirm in a worktree dialog | `⌘↩` |
| Toggle sidebar | `⌘⌃S` |

## Views

| Action | Keys |
| --- | --- |
| Toggle Canvas | `⌘⌥↩` |
| Toggle Shelf | `⌘⇧↩` |

**In Shelf**, `⌘⌃←` `⌘⌃→` flip between books, `⌥⌃1` … `⌥⌃9` jump to a book, and `⌘⌃↑` `⌘⌃↓` move through the open book's tabs.

**In Canvas**, `⌘⌃` with an arrow moves to the nearest card in that direction.

| Canvas action | Keys |
| --- | --- |
| Select all cards (broadcast) | `⌘⌥A` |
| Arrange | `⌘⌥R` |
| Organize | `⌘⌥G` |
| Tile | `⌘⌥T` |
| Expand / restore the card | `⌘⌥E` |
| Clear the selection | `Esc` |
| Zoom | `⌘`-scroll, or pinch |

## Terminal

| Action | Keys |
| --- | --- |
| Tab 1 to 9 | `⌘1` … `⌘9` |
| Previous / next tab | `⌘⇧[` / `⌘⇧]` |
| Previous / next pane | `⌘[` / `⌘]` |
| Pane above, below, left, right | `⌘⌥↑` `⌘⌥↓` `⌘⌥←` `⌘⌥→` |
| Zoom the pane | `⌘⌥⇧F` |
| Find / next / previous | `⌘F` / `⌘G` / `⌘⇧G` |

These come from Ghostty and follow your Ghostty config. Typical defaults:

| Action | Keys |
| --- | --- |
| New tab | `⌘T` |
| Close pane | `⌘W` |
| Close tab | `⌘⇧W` |
| Undo close (within 5 seconds) | `⌘Z` or `⌘⇧T` |
| Font size bigger / smaller / reset | `⌘+` / `⌘-` / `⌘0` |
| Use selection for find | `⌘E` |

## How remapping works

- Your changes are saved in `~/.prowl/settings.json`.
- Prowl's shortcuts win over Ghostty's: a Ghostty binding that collides with one is turned off, and tab and pane navigation are taught to Ghostty so they work inside the terminal.
- A [custom command](/manual/custom-commands/)'s key wins over both. Recording a shortcut that is already taken asks before replacing it.
- `⌘Q` cannot be changed.

> [!TIP]
> Mind the modifiers. `⌥⌃↓` is the next *agent*, `⌘⌥↓` the pane *below*, `⌘⌃↓` the next *worktree* (or tab, in Shelf).
