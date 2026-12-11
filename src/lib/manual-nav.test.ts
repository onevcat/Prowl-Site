import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { test } from "node:test";
import { LEGACY_ROUTES, ORDER, SECTIONS, hrefOf } from "./manual-nav.ts";

const ROOT = new URL("../..", import.meta.url).pathname;
const CONTENT = join(ROOT, "src/content/manual");

function markdownFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return markdownFiles(path);
    return name.endsWith(".md") && name !== "README.md" ? [path] : [];
  });
}

const slugs = markdownFiles(CONTENT).map((path) => relative(CONTENT, path).replace(/\.md$/, ""));

function frontmatter(slug: string): Record<string, string | string[]> {
  const text = readFileSync(join(CONTENT, `${slug}.md`), "utf8");
  const block = text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
  const data: Record<string, string | string[]> = {};
  let listKey = "";
  for (const line of block.split("\n")) {
    const item = line.match(/^\s+-\s+(.*)$/);
    if (item && listKey) {
      (data[listKey] as string[]).push(item[1].trim());
      continue;
    }
    const pair = line.match(/^([a-z]+):\s*(.*)$/);
    if (!pair) continue;
    const [, key, value] = pair;
    if (value === "") {
      data[key] = [];
      listKey = key;
    } else if (value.startsWith("[")) {
      data[key] = value.slice(1, -1).split(",").map((s) => s.trim()).filter(Boolean);
      listKey = "";
    } else {
      data[key] = value;
      listKey = "";
    }
  }
  return data;
}

test("every manual page is in the navigation exactly once", () => {
  assert.deepEqual([...ORDER].sort(), [...slugs].sort());
  assert.equal(new Set(ORDER).size, ORDER.length, "a slug appears in two sections");
  for (const section of SECTIONS) assert.ok(section.slugs.length > 0, `empty section ${section.id}`);
});

test("every page names its sources, and its related pages exist", () => {
  for (const slug of slugs) {
    const data = frontmatter(slug);
    assert.ok(typeof data.title === "string" && data.title, `${slug}: title`);
    assert.ok(typeof data.description === "string" && data.description, `${slug}: description`);
    const sources = data.sources as string[] | undefined;
    assert.ok(sources && sources.length > 0, `${slug}: sources`);
    for (const related of (data.related as string[] | undefined) ?? []) {
      assert.ok(ORDER.includes(related), `${slug}: unknown related page ${related}`);
    }
  }
});

test("legacy routes point at real pages and never at themselves", () => {
  for (const [from, to] of Object.entries(LEGACY_ROUTES)) {
    assert.ok(to === "" || ORDER.includes(to), `${from} → ${to}: no such page`);
    assert.notEqual(from, to, `${from} redirects to itself`);
    assert.ok(!ORDER.includes(from), `${from} is a live page and a redirect`);
  }
});

test("public/_redirects carries every legacy route, with and without the slash", () => {
  const lines = new Set(
    readFileSync(join(ROOT, "public/_redirects"), "utf8")
      .split("\n")
      .map((line) => line.trim().split(/\s+/).join(" "))
      .filter((line) => line.startsWith("/manual/")),
  );
  const expected = new Set<string>();
  for (const [from, to] of Object.entries(LEGACY_ROUTES)) {
    for (const path of [`/manual/${from}`, `/manual/${from}/`]) expected.add(`${path} ${hrefOf(to)} 301`);
  }
  assert.deepEqual([...lines].sort(), [...expected].sort());
});
