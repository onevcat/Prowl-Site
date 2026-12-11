import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// The manual: Markdown pages written for this site, verified against the Prowl
// repository (see src/content/manual/README.md for how to keep them current).
// Reading order and sections live in src/lib/manual-nav.ts.
const manual = defineCollection({
  loader: glob({ pattern: ["**/*.md", "!README.md"], base: "./src/content/manual" }),
  schema: z.object({
    /** Page title, rendered as the H1. */
    title: z.string(),
    /** Shorter label for the sidebar, when the title is long. */
    nav: z.string().optional(),
    /** One or two sentences: the lead, the meta description, and the llms.txt entry. */
    description: z.string(),
    /** Extra search terms that the page text may not contain. */
    keywords: z.array(z.string()).default([]),
    /** Pages to suggest at the end, by slug. */
    related: z.array(z.string()).default([]),
    /**
     * Paths in the Prowl repository this page was verified against. `npm run manual:drift`
     * reports pages whose sources changed after the baseline in manual-baseline.json.
     */
    sources: z.array(z.string()).min(1),
  }),
});

export const collections = { manual };
