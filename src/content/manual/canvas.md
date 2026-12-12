---
title: Canvas
description: Every tab as a live terminal card on a zoomable board. Watch the whole fleet at once, and type one command into many agents.
keywords: [canvas, board, cards, zoom, pan, broadcast, multi-select, select all, arrange, organize, tile, expand card, freeform, overview]
related: [shelf, concepts, agent-states, reference/shortcuts]
sources:
  - docs/components/canvas.md
  - docs/components/view-modes.md
---

Canvas turns every open tab into a card on one board. Each card is the real terminal, not a picture of it: watch six agents work side by side, click into any one and type. A card whose agent finished lights up.

![Canvas: six terminal cards tiled across the window, each with an agent at work](/images/shots/canvas.webp "Canvas, tiled. Every card is a live terminal.")

Open and close it with `⌘⌥↩`, or choose **Canvas** in the toolbar's view switcher. To start in Canvas every time, set **Settings → General → Default Views → Open when launching Prowl**.

## Type once, reach every agent

This is what Canvas is for.

1. Select cards: `⌘`-click each one, or press `⌘⌥A` to select them all. With two or more selected, the toolbar says **Broadcasting to *N* cards**.
2. Type in the card you are focused on. What you type, and every command you submit, goes to every selected card.
3. `Esc` or a click on the empty board ends it.

"Run the tests", "commit", `/clear`, "continue": one keystroke for the whole fleet. Cards that are selected but not focused get a faint shield, so you can tell where your typing goes. Click a selected card (without `⌘`) to type into it instead; `⌘`-click it to drop it from the selection.

## Move around

| Do | How |
| --- | --- |
| Type into a card | Click it |
| Go to the nearest card in a direction | `⌘⌃↑` `⌘⌃↓` `⌘⌃←` `⌘⌃→` |
| Expand a card to fill the view, and back | `⌘⌥E`, or double-click its title bar |
| Move a card | Drag its title bar |
| Resize a card | Drag an edge or corner |
| Pan | Drag the empty board |
| Zoom | `⌘`-scroll, or pinch |
| Close a card (its tab) | The × in its title bar |

Right-click a title bar to rename the tab, change its icon or close tabs.

## Layouts that stay

Three toolbar buttons lay the cards out, and the board keeps doing so as cards come and go and the window changes size:

- **Arrange**, `⌘⌥R`: pack the cards at their own sizes to fit the window.
- **Organize**, `⌘⌥G`: a tidy grid of same-size cards.
- **Tile**, `⌘⌥T`: resize every card to fill the window, like a tiling window manager. Few cards stay large; many cards zoom out so each stays readable.

Drag or resize a card yourself and the board becomes **freeform**: cards stay where you put them, and a new card goes in a free spot next to the focused one, never on top of another. Press a layout button to go back.

From the command line: `prowl canvas layout tile --show` switches to Canvas and tiles the board; `prowl canvas status --json` reports the current layout.

## Canvas, Shelf or Normal

Canvas is for watching many agents at once and telling them all the same thing. [Shelf](/manual/shelf/) is for going through them one by one from the keyboard. Normal is one project at a time. [Concepts](/manual/concepts/#three-views-of-the-same-tree) compares them.

> [!TIP]
> The toolbar follows the focused card: its pull request status, **Run**, and custom commands all act on that card's project. `⌘⌃G` opens its pull request.
