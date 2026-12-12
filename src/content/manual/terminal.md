---
title: Terminal
description: Tabs, splits and panes on the Ghostty engine. Your Ghostty config, fonts, find, links, undo close and the layout Prowl restores at launch.
keywords: [terminal, tab, split, pane, ghostty, config, font size, find, search, scrollback, undo close, links, clipboard, cjk font, shell integration, osc 133, term_program, layout restore]
related: [concepts, canvas, agent-states, reference/shortcuts]
sources:
  - docs/components/terminal.md
  - docs/reference/keyboard-shortcuts.md
---

Every terminal in Prowl is [Ghostty](https://ghostty.org), embedded natively. A project has tabs; a tab holds one or more panes, split side by side or stacked. The text, the speed and the Unicode are Ghostty's; Prowl adds the projects, the agents and the views around it.

## Tabs

| Do | How |
| --- | --- |
| New tab | `⌘T` |
| Go to tab 1 to 9 | `⌘1` … `⌘9` |
| Previous / next tab | `⌘⇧[` / `⌘⇧]` |
| Close the focused pane | `⌘W` |
| Bring back what you just closed | `⌘Z` or `⌘⇧T`, within 5 seconds |
| Rename, change icon, close others | Right-click the tab |
| Reorder | Drag the tab |

A tab's title is the one you gave it, otherwise the title the running program sets, otherwise the worktree's name with a number, such as `fix-login 1`. Its icon follows what runs in it: an agent shows its own icon.

> [!WARNING]
> Any program can set any title, and titles lag. Never pick a pane by its title in a script. Use its `pane.id` from `prowl list --json`; see [For agents](/manual/for-agents/).

## Splits

New splits use your Ghostty key bindings (Ghostty's defaults are `⌘D` to the right and `⌘⇧D` below). The open book in [Shelf](/manual/shelf/) has buttons for both, and `prowl create pane` makes one from a script.

| Do | Keys |
| --- | --- |
| Previous / next pane | `⌘[` / `⌘]` |
| Pane above, below, left, right | `⌘⌥↑` `⌘⌥↓` `⌘⌥←` `⌘⌥→` |
| Zoom the pane to fill the tab, and back | `⌘⌥⇧F` |

Hover the strip at a pane's top for its zoom and close buttons.

**Undo close** brings back the pane or tab exactly as it was: same place, same running program, same scrollback. Closing a pane you typed in within the last 10 seconds asks first.

## Your Ghostty config

Prowl reads the same config files as Ghostty itself (`~/.config/ghostty/config` and friends), so fonts, themes and key bindings carry over and changes apply to both.

To give Prowl a config of its own, use **Settings → General → Terminal Config → Choose File…**. That file **replaces** Ghostty's; it is not added on top. **Use Ghostty's Config** goes back.

Some things worth knowing:

- **Font size**: `⌘+`, `⌘-`, `⌘0`. Prowl remembers it for every project.
- **Colours** follow the macOS light or dark appearance; set a Ghostty theme for anything else.
- **Chinese, Japanese and Korean text** gets one consistent system font (PingFang, Hiragino Sans or Apple SD Gothic Neo, by your system language) unless your config sets `font-family` or `font-codepoint-map`.
- **`env = NAME=value`** in the config sets a variable in every terminal.
- **The `ghostty` command** inside a pane is Prowl's embedded Ghostty, so `ghostty +list-themes` works, and with `shell-integration-features = ssh-terminfo` your remote hosts get the right terminfo.

## Find, links and the clipboard

- `⌘F` opens find; `⌘G` and `⌘⇧G` step through matches.
- `⌘`-click opens a link. Web links and safe local files open at once. Another app's link (`vscode://…`) asks first; apps, scripts and executables are blocked, with a **Copy Link** button.
- Pasting several lines into a program that did not ask for it, and programs reading your clipboard, ask first. These follow Ghostty's `clipboard-*` settings.

## Shell integration

Ghostty's shell integration tells Prowl when a command starts and ends, and with what exit code. That powers [long-command notifications](/manual/notifications/#long-commands), `prowl send --capture`, and the fast release of an agent that exits. Each pane also has `TERM_PROGRAM=prowl`, so a script can tell it runs in Prowl.

## Prowl remembers the layout

With **Settings → General → Terminal Layout → Restore terminal layout on launch** on (the default), Prowl reopens every project's tabs and splits, with their titles, icons and folders, at launch. Each pane starts a fresh shell: programs and agents do not restart by themselves.
