// Plain-Markdown versions of the manual for agents: /manual/<slug>.md,
// /llms.txt and /llms-full.txt. Pure functions, so they can be unit-tested.

export const SITE = "https://prowl.cat";

/**
 * Make site-relative links absolute, and point manual links at the Markdown
 * version of the page, so an agent that follows a link stays in plain text.
 */
export function absolutizeLinks(markdown: string): string {
  return markdown.replace(/\]\((\/[^)\s]*)(\s+"[^"]*")?\)/g, (_match, href: string, title = "") => {
    const [pathPart, hash] = href.split("#");
    let target = pathPart;
    const manual = pathPart.match(/^\/manual\/(.+?)\/?$/);
    if (/^\/manual\/?$/.test(pathPart)) target = "/llms.txt";
    else if (manual && !/\.(md|json|txt)$/.test(manual[1])) target = `/manual/${manual[1]}.md`;
    return `](${SITE}${target}${hash ? `#${hash}` : ""}${title})`;
  });
}

/** State badges are HTML for the eyes; in plain Markdown they are just the word. */
export function plainStates(markdown: string): string {
  return markdown.replace(/<span class="state[^"]*">([^<]*)<\/span>/g, "**$1**");
}

export interface MarkdownPage {
  slug: string;
  title: string;
  description: string;
  body: string;
}

/** One page as a standalone Markdown document. */
export function pageMarkdown(page: MarkdownPage, version: string): string {
  const body = absolutizeLinks(plainStates(page.body.trim()));
  return [
    `# ${page.title}`,
    "",
    `> ${page.description}`,
    "",
    body,
    "",
    "---",
    "",
    `Prowl manual · ${SITE}/manual/${page.slug}/ · verified against Prowl ${version} · index: ${SITE}/llms.txt`,
    "",
  ].join("\n");
}
