# Repository Guidelines

## Project Structure & Module Organization
- Root entrypoint files: `package.json`, `astro.config.mjs`, `tsconfig.json`, and `README.md`.
- Source code: `src/`.
  - `src/pages/`: route entry files (`.astro`, `.md`) served by Astro. The home page is composed from section components in `src/components/`.
  - `src/components/`: reusable UI components.
  - `src/layouts/`: shared page layout wrappers.
- Static assets: `public/` (copied directly to output). Product screenshots live in `public/images/shots/`.
- Manual content: `src/content/manual/` holds the manual as authored Markdown, one page per file; read `src/content/manual/README.md` before editing it. Sections, reading order and legacy redirects live in `src/lib/manual-nav.ts`; Markdown extras (callouts, keycaps, figures) in `src/lib/rehype-manual.mjs`; the agent-facing Markdown outputs (`/manual/<page>.md`, `/llms.txt`) in `src/lib/manual-markdown.ts`.
- Built output: `dist/` (generated, do not edit).
- Generated typing artifacts: `.astro/` (generated, do not edit manually).
- Project context: this repository is the public homepage for the Prowl macOS app.

## Authoritative Source for Prowl References
- The app source repository is `https://github.com/onevcat/Prowl`.
- When validating product details, feature wording, or behavior references, first check local app source if available:
  - prefer `../Prowl`
  - fallback to `../supacode`
- If neither local path has the needed context, use the GitHub repository above.

## Build, Test, and Development Commands
- `npm install`: install dependencies from `package.json`.
- `npm run dev`: start local dev server at `http://localhost:4321`.
- `npm run build`: run the Astro production build, output to `./dist`. `--force` is set so the content-layer cache never hides a rehype/plugin change.
- `npm run manual:drift`: list manual pages whose `sources` changed in the Prowl repository since `src/content/manual/manual-baseline.json`. Uses `$PROWL_REPO`, then `../Prowl`, then a temporary clone. After updating the pages, `npm run manual:drift -- --bump`.
- `npm run preview`: preview the build locally.
- `npm run astro <subcommand>`: invoke Astro CLI directly, e.g. `npm run astro check`.

## Coding Style & Naming Conventions
- Use existing conventions: 2-space indentation, semicolons, double quotes in JS/TS imports and strings, especially inside `.astro` scripts.
- Keep `.astro` components and layout names in PascalCase; prefer kebab-case filenames for routes.
- Keep CSS class names readable and scoped (`kebab-case`), and place page-local styles in-page unless intentionally shared.
- Keep TypeScript strict-friendly types when adding script logic.
- No dedicated formatter/lint configuration exists in the repo; keep style consistent with surrounding files.

## Testing Guidelines
- `npm test` runs the unit tests under `src/lib/*.test.ts` with `node --test`. Run `npm run build` first: `dist-links.test.ts` checks that every internal link and anchor in `dist/` (HTML, the `.md` pages and `llms.txt`) resolves.
- Before opening PRs, run:
  - `npm run build` for compile and type-check validation.
  - `npm test`.
  - Manual smoke checks via `npm run dev` on primary pages (`/`, `/manual/`, `/releases/`), at desktop and phone widths and with reduced motion.
- New tests use `*.test.ts` naming, colocated with the code they cover.

## Commit & Pull Request Guidelines
- The repository currently has no explicit commit convention file; use Conventional Commits:
  - `type(scope?): subject`
  - Examples: `feat(home): refine hero copy`, `fix: correct link path`.
- Keep commits small and scoped.
- PR description should include:
  - what changed and why,
  - verification commands run,
  - screenshot for UI-visible changes,
  - related issue/task reference if available.

## Security & Configuration Tips
- Do not commit secrets or environment files (for example, `.env`, `.env.production`).
- Avoid committing `dist/` unless intentionally vendoring build output.
- Validate external URLs and image paths, since the site is rendered and distributed as static assets.

## Visual Direction
- The home page follows the "Eyes in the Dark" direction contract at the top of `<body>` in `src/layouts/Layout.astro`. Read it before changing the look.
- Light belongs to the subject: the eyes and the agent state colours (blocked, done, working, idle). Do not add decorative glows to buttons or cards.
- Every animated scene needs a still version under `prefers-reduced-motion`.
- Home page copy lives in `src/i18n/home.ts` for both English and Simplified Chinese. Change both languages together; Chinese follows the app glossary (`docs-ai/070-app-localization/glossary.md` in the Prowl repository).
- Demo content (agents, prompts, the night shift) is illustrative; product claims must match the Prowl repository.
- Scripts that measure layout or build ScrollTriggers wait for `stylesReady()` (`src/scripts/viewport.ts`) first: Safari can run cached scripts before an uncached stylesheet applies. Pin lengths use `stableViewportHeight()`, not `innerHeight`, and canvases follow their own size with `ResizeObserver`, not the window `resize` event, so the mobile toolbar does not move the page.
- Test phone changes in Mobile Safari (an iOS simulator), not only in a narrow desktop window.
