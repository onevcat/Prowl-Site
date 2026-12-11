# Writing the Prowl manual

This folder is the manual at prowl.cat/manual/. One Markdown file is one page; the file's path is
its URL (`reference/cli.md` → `/manual/reference/cli/`). This README is not a page.

The Prowl repository's `docs/` are the exhaustive, agent-facing specification. The manual is
something else: what a person needs to use Prowl well, one task per page, short enough to read.
When a detail is only useful to someone implementing or debugging Prowl, link to the Prowl docs
instead of copying it.

## A page

```markdown
---
title: Agent Profiles              # the page's H1 and <title>
nav: Profiles                      # optional, shorter label for the sidebar
description: One sentence. It is the lead under the title, the search snippet, and the line in llms.txt.
keywords: [profile, preset, …]     # extra search terms
related: [agent-states, cli]       # slugs, shown as cards at the end
sources:                           # Prowl files this page was checked against
  - docs/components/agent-profiles.md
  - App/Sources/Features/Settings/Views/AgentProfileEditorView.swift
---

Body. No H1: the title is rendered from the frontmatter.
```

Add a new page to a section in `src/lib/manual-nav.ts`; the build fails if a page is missing from
the navigation or a `related` slug does not exist. Renaming or removing a page needs an entry in
`LEGACY_ROUTES` and the matching lines in `public/_redirects` (a test keeps them in step).

## How it reads

- Lead with what the feature is *for*, in one or two sentences. Then how to use it. Then settings
  and limits.
- Plain, short sentences. Second person. One idea per paragraph.
- UI labels in **bold**, exactly as the app shows them. Menu paths with arrows:
  **Settings → Agents → Display**. Check labels in the Prowl source, not from memory.
- Commands, paths, flags and environment variables in `code`.
- Tables for keys, settings and options; lists for steps.
- Agent states are a word and a colour, never a colour alone. In a table, use
  `<span class="state state-blocked">Blocked</span>` (also `done`, `working`, `idle`).

## Markdown extras

- **Keycaps**: inline code that is only a key chord (`⌘P`, `⌘⇧Y`, `⌥⌃↓`, `Esc`, `↩`) renders as
  keycaps. Anything else stays code.
- **Callouts**: GitHub alerts.

  ```markdown
  > [!TIP]
  > The loop that pays off: …
  ```

  `NOTE` and `IMPORTANT` for facts to keep in mind, `TIP` for a better way, `WARNING` and
  `CAUTION` for something that can go wrong. At most one or two per page.
- **Figures**: an image alone in its paragraph becomes a framed figure, captioned by its title.
  Screenshots live in `public/images/shots/` (see `docs/screenshots.md`); phone screenshots
  (`mirror-*`) get a narrower frame.

  ```markdown
  ![What the image shows, for screen readers](/images/shots/canvas.webp "The caption.")
  ```

- **Links** between pages use site paths with a trailing slash: `/manual/agent-states/#remote-agents-over-ssh`.
  The Markdown version of each page rewrites them to `.md` links. `npm test` (after a build)
  fails on a link or anchor that does not exist.
- No definition lists (GFM has none): use `- **Term**: definition`.

## Keeping it true

Every claim must hold for the Prowl version in `manual-baseline.json`. To find what changed:

```bash
npm run manual:drift                 # pages whose sources changed in Prowl, with the commits
# … update those pages …
npm run manual:drift -- --bump       # record the new Prowl commit and version
```

It reads `$PROWL_REPO`, then `../Prowl`, and otherwise clones `onevcat/Prowl`. It also lists
changed Prowl docs that no page claims, which is where a new feature usually shows up first.
