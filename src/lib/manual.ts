import { getCollection, type CollectionEntry } from "astro:content";
import { SECTIONS, hrefOf, markdownHrefOf, sectionOf, type ManualSection } from "./manual-nav";
import baseline from "../content/manual/manual-baseline.json";

export type ManualEntry = CollectionEntry<"manual">;

export interface ManualDoc {
  entry: ManualEntry;
  /** Route slug without leading or trailing slash, e.g. `canvas` or `reference/cli`. */
  slug: string;
  href: string;
  /** The same page as plain Markdown, for agents. */
  markdownHref: string;
  title: string;
  /** Sidebar label. */
  nav: string;
  description: string;
  keywords: string[];
  section: ManualSection;
}

export interface ManualGroup {
  section: ManualSection;
  docs: ManualDoc[];
}

/** The Prowl commit and date the manual was last verified against. */
export const BASELINE = baseline as { commit: string; date: string; version: string };

let cache: Promise<{ docs: ManualDoc[]; groups: ManualGroup[]; bySlug: Map<string, ManualDoc> }> | null = null;

export function loadManual() {
  if (!cache) cache = build();
  return cache;
}

async function build() {
  const entries = await getCollection("manual");
  const bySlug = new Map<string, ManualDoc>();
  for (const entry of entries) {
    const slug = entry.id;
    const section = sectionOf(slug);
    if (!section) throw new Error(`Manual page "${slug}" is not listed in src/lib/manual-nav.ts.`);
    bySlug.set(slug, {
      entry,
      slug,
      href: hrefOf(slug),
      markdownHref: markdownHrefOf(slug),
      title: entry.data.title,
      nav: entry.data.nav ?? entry.data.title,
      description: entry.data.description,
      keywords: entry.data.keywords,
      section,
    });
  }
  const groups: ManualGroup[] = SECTIONS.map((section) => ({
    section,
    docs: section.slugs.map((slug) => {
      const doc = bySlug.get(slug);
      if (!doc) throw new Error(`src/lib/manual-nav.ts lists "${slug}", but src/content/manual/${slug}.md is missing.`);
      return doc;
    }),
  }));
  const docs = groups.flatMap((g) => g.docs);
  for (const doc of docs) {
    for (const related of doc.entry.data.related) {
      if (!bySlug.has(related)) throw new Error(`${doc.slug}.md: related page "${related}" does not exist.`);
    }
  }
  return { docs, groups, bySlug };
}

/** Remove inline Markdown so titles and leads read as plain text. */
export function stripInline(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[`*_]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
