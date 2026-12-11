import type { APIRoute } from "astro";
import { loadManual, BASELINE } from "../lib/manual";
import { pageMarkdown } from "../lib/manual-markdown";

// The whole manual as one Markdown file, in reading order.
export const GET: APIRoute = async () => {
  const { docs } = await loadManual();
  const pages = docs.map((doc) =>
    pageMarkdown({ slug: doc.slug, title: doc.title, description: doc.description, body: doc.entry.body ?? "" }, BASELINE.version),
  );
  return new Response(pages.join("\n\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
