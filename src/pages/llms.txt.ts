import type { APIRoute } from "astro";
import { loadManual, BASELINE } from "../lib/manual";
import { SITE } from "../lib/manual-markdown";

// https://llmstxt.org: a Markdown index of the manual for language models.
export const GET: APIRoute = async () => {
  const { groups } = await loadManual();
  const lines = [
    "# Prowl",
    "",
    "> Prowl is a free, native macOS terminal for running AI coding agents in parallel (Claude Code, Codex, Gemini CLI, Cursor Agent, Copilot, Pi, and more): one git worktree per agent, live views of every session, and a clear signal when an agent is blocked or done. It is built on libghostty and requires macOS 26 or later.",
    "",
    `Every link below is the Markdown version of one manual page; the HTML version drops the \`.md\` and ends in a slash. The manual was verified against Prowl ${BASELINE.version}. ${SITE}/llms-full.txt is the whole manual in one file. The \`prowl\` CLI and its bundled agent skills (\`prowl skills install\`) are the way for an agent to act on Prowl; see "For agents" below.`,
    "",
  ];
  for (const { section, docs } of groups) {
    lines.push(`## ${section.label}`, "");
    for (const doc of docs) lines.push(`- [${doc.title}](${SITE}${doc.markdownHref}): ${doc.description}`);
    lines.push("");
  }
  lines.push(
    "## Optional",
    "",
    `- [Release notes](${SITE}/releases/): what changed in each version.`,
    "- [Agent-facing manual in the Prowl repository](https://github.com/onevcat/Prowl/tree/main/docs): the exhaustive, implementation-level docs that also ship inside the app (Prowl.app/Contents/Resources/docs).",
    "- [Source code](https://github.com/onevcat/Prowl)",
    "",
  );
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
