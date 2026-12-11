// The reading order of the manual. Every page in src/content/manual must appear
// here exactly once (manual-nav.test.ts checks it). The index page ("") is
// src/pages/manual/index.astro, not a Markdown file.

export interface ManualSection {
  id: string;
  label: string;
  /** One line for the index page. */
  blurb: string;
  slugs: string[];
}

export const SECTIONS: ManualSection[] = [
  {
    id: "start",
    label: "Start here",
    blurb: "Install Prowl, run your first agents, and learn the four words the rest of the manual uses.",
    slugs: ["install", "quick-start", "concepts"],
  },
  {
    id: "projects",
    label: "Projects",
    blurb: "Where the work lives: repositories, one worktree per agent, multi-repo workspaces, and folders on other machines.",
    slugs: ["projects", "workspaces", "remote-projects"],
  },
  {
    id: "agents",
    label: "Agents",
    blurb: "Launch agents your way, and always know which one needs you.",
    slugs: ["agent-profiles", "agent-states", "active-agents", "agent-island", "notifications"],
  },
  {
    id: "views",
    label: "Views & terminal",
    blurb: "Three ways to see the same sessions, and the native terminal underneath.",
    slugs: ["canvas", "shelf", "terminal", "command-palette"],
  },
  {
    id: "ship",
    label: "Review & ship",
    blurb: "See what an agent changed, then take it through the pull request.",
    slugs: ["diff", "pull-requests"],
  },
  {
    id: "automate",
    label: "Automate",
    blurb: "Put routines on a key, loop agents through workflows, and let agents drive Prowl.",
    slugs: ["custom-commands", "workflows", "cli"],
  },
  {
    id: "away",
    label: "Away from the Mac",
    blurb: "Follow and answer your agents from an iPhone, an iPad, or another Mac.",
    slugs: ["mirror"],
  },
  {
    id: "reference",
    label: "Reference",
    blurb: "Exact lookups: every shortcut, command, setting, file, and supported agent.",
    slugs: [
      "reference/shortcuts",
      "reference/cli",
      "reference/agents",
      "reference/settings",
      "reference/files",
      "troubleshooting",
      "for-agents",
    ],
  },
];

/** Every slug, in reading order. */
export const ORDER: string[] = SECTIONS.flatMap((s) => s.slugs);

export function sectionOf(slug: string): ManualSection | undefined {
  return SECTIONS.find((s) => s.slugs.includes(slug));
}

export function hrefOf(slug: string): string {
  return slug ? `/manual/${slug}/` : "/manual/";
}

export function markdownHrefOf(slug: string): string {
  return slug ? `/manual/${slug}.md` : "/llms.txt";
}

/**
 * Old routes (the synced agent manual, before December 2026) and where their
 * content lives now. public/_redirects carries one 301 per entry (manual-nav.test.ts
 * keeps the two in step), so links from the Prowl README and old bookmarks keep working.
 */
export const LEGACY_ROUTES: Record<string, string> = {
  overview: "",
  "components/view-modes": "concepts",
  "components/canvas": "canvas",
  "components/shelf": "shelf",
  "components/repositories-and-worktrees": "projects",
  "components/workspaces": "workspaces",
  "components/remote-folders": "remote-projects",
  "components/terminal": "terminal",
  "components/command-palette": "command-palette",
  "components/active-agents": "active-agents",
  "components/agent-island": "agent-island",
  "components/agent-profiles": "agent-profiles",
  "components/agent-detection": "agent-states",
  "components/notifications": "notifications",
  "components/custom-actions": "custom-commands",
  "components/workflows": "workflows",
  "components/handoff": "workflows",
  "components/cli": "reference/cli",
  "components/diff-view": "diff",
  "components/github-pull-requests": "pull-requests",
  "components/settings": "reference/settings",
  "components/updates": "install",
  "reference/keyboard-shortcuts": "reference/shortcuts",
  "reference/settings-fields": "reference/settings",
  "skills/prowl-cli": "for-agents",
  "skills/prowl-workflow": "workflows",
  "skills/prowl-workflow/references/authoring": "workflows",
  "skills/prowl-workflow/references/actions": "workflows",
  "skills/prowl-workflow/references/runbook": "workflows",
  "remote-mirror": "mirror",
  "remote-mirror-wire": "mirror",
};
