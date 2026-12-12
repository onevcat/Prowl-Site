# prowl.cat

Source of [prowl.cat](https://prowl.cat), the website of [Prowl](https://github.com/onevcat/Prowl),
the native macOS terminal for running AI coding agents in parallel. Built with
[Astro](https://astro.build).

## The idea

The page is the night a cat hunts in. Your agents are lights in the dark, and Prowl is the pair
of eyes that always looks at the one that needs you. The direction contract is the HTML comment
at the top of `<body>` in `src/layouts/Layout.astro`.

| Part | Source | What it does |
| --- | --- | --- |
| The watch | `src/components/Watch.astro`, `src/scripts/watch.ts`, `src/scripts/eyes-gl.ts` | Procedural WebGL cat eyes over ten demo agents. A blocked agent pulls the gaze; click it to answer, and the cat slow-blinks. The menu-bar notch is a live Agent Island. Scrolling dives through the pupil into a Canvas screenshot lit by a moving night-vision light. |
| Interlude and pack | `src/components/Interlude.astro` | Words that light up on scroll, then the supported agent CLIs. |
| Nine lives | `src/components/Constellation.astro`, `src/data/constellation.ts` | *Felis prowlus*, a constellation traced from the app icon. Nine bright stars, nine features. |
| Night shift | `src/components/NightShift.astro` | 23:04 to 07:00 on scroll: Prowl Mirror, Review Loop, agents over SSH. |
| The leash | `src/components/Leash.astro` | The `prowl` CLI acted out in a terminal and a pane map. |
| Field notes | `src/components/Specs.astro` | The fundamentals on a specimen tag. |
| Finale | `src/components/Finale.astro` | Download, then the eyes close. |

The home page exists in English (`/`) and Simplified Chinese (`/zh/`). Both render
`src/components/HomePage.astro`; every word lives in `src/i18n/home.ts`, and the Chinese copy
follows the app's glossary (`docs-ai/070-app-localization/glossary.md` in the Prowl repository).
Only `/zh/` loads Noto Serif SC, for Chinese headings. The manual and release notes are English
only.

The cat silhouette (`src/components/Cat.astro`, `src/data/cat-path.ts`) is traced from the app
icon with potrace, in the icon's 1024 px coordinate space, so the constellation stars and the
silhouette share coordinates.

Every effect has a still version: with `prefers-reduced-motion`, the hero is one rendered frame,
the dive becomes a plain section, and the scroll scenes are laid out flat. Without WebGL, an SVG
pair of eyes stands in.

## Other pages

| Route | Source | Notes |
| --- | --- | --- |
| `/manual/` | `src/content/manual/` | The manual, written for people and agents, checked against the Prowl source. |
| `/manual/<page>.md`, `/llms.txt`, `/llms-full.txt` | `src/pages/` | The manual as plain Markdown, for agents. |
| `/releases/` | `src/pages/releases.astro` | Release notes from `CHANGELOG.md`, fetched at build time. |
| `/privacy`, `/terms` | `src/pages/*.md` | Legal pages. |
| `/og.png` | `src/pages/og.png.ts` | Social card: a still of the eyes (`public/images/og-eyes.jpg`) and the headline, with Satori. |
| `/details` | `public/_redirects` | The old feature tour; redirects to `/#nine-lives`. |
| `/appcast.xml` | `public/_redirects` | Redirects to the latest GitHub release's Sparkle appcast. |

## The manual is written here, and checked against Prowl

The manual lives in `src/content/manual/` as Markdown, one file per page. It is written for this
site (short pages, one task each, for people first and agents too), not copied from the Prowl
repository, whose `docs/` stay the exhaustive, agent-facing specification.

- `src/lib/manual-nav.ts` owns the sections, the reading order and the redirects from old routes.
- Every page lists the Prowl files it was checked against in its `sources:` frontmatter.
  `src/content/manual/manual-baseline.json` records the Prowl commit they were checked at.
- `npm run manual:drift` lists the pages whose sources changed in Prowl since then, with the
  commits. Update those pages, then `npm run manual:drift -- --bump`.
- Each page is also served as Markdown at `/manual/<page>.md`, and the whole manual is indexed at
  `/llms.txt` and `/llms-full.txt`.

`src/content/manual/README.md` has the writing conventions.

## Screenshots

`public/images/shots/` holds product screenshots. The Prowl `README.md` loads several of them by
URL, so do not rename or remove a file without updating it. `docs/screenshots.md` records how
they were captured.

## Commands

```bash
npm install
npm run dev        # serve at http://localhost:4321
npm run build      # build to ./dist
npm run preview    # serve ./dist
npm test           # unit tests and the link check; run the build first
npm run manual:drift  # manual pages whose Prowl sources changed (uses ../Prowl or $PROWL_REPO)
```

Node 24 (`.node-version`; Astro needs 22.23.4 or newer).
