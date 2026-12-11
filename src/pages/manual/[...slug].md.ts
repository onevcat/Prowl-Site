import type { APIRoute, GetStaticPaths } from "astro";
import { loadManual, BASELINE, type ManualDoc } from "../../lib/manual";
import { pageMarkdown } from "../../lib/manual-markdown";

// /manual/<slug>.md: the page as plain Markdown, for agents and for "Copy page".
export const getStaticPaths: GetStaticPaths = async () => {
  const { docs } = await loadManual();
  return docs.map((doc) => ({ params: { slug: doc.slug }, props: { doc } }));
};

export const GET: APIRoute = ({ props }) => {
  const doc = (props as { doc: ManualDoc }).doc;
  const text = pageMarkdown(
    { slug: doc.slug, title: doc.title, description: doc.description, body: doc.entry.body ?? "" },
    BASELINE.version,
  );
  return new Response(text, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
};
