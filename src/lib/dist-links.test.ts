// Every internal link in the built site must land on a real page and, when it
// names one, a real heading. Run `npm run build` first; without dist/ this skips.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const DIST = new URL("../../dist", import.meta.url).pathname;
const SITE = "https://prowl.cat";

function files(dir: string, ext: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return files(path, ext);
    return path.endsWith(ext) ? [path] : [];
  });
}

function fileFor(pathname: string): string | undefined {
  const clean = decodeURIComponent(pathname);
  const candidates = clean.endsWith("/")
    ? [join(DIST, clean, "index.html")]
    : [join(DIST, clean), join(DIST, clean, "index.html"), join(DIST, `${clean}.html`)];
  return candidates.find((path) => existsSync(path) && statSync(path).isFile());
}

const idCache = new Map<string, Set<string>>();
function idsIn(file: string): Set<string> {
  let ids = idCache.get(file);
  if (!ids) {
    ids = new Set([...readFileSync(file, "utf8").matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
    idCache.set(file, ids);
  }
  return ids;
}

/** For a Markdown page, its anchors are the ids of the HTML version. */
function htmlTwin(file: string): string {
  return file.endsWith(".md") ? file.replace(/\.md$/, "/index.html") : file;
}

function check(href: string, from: string, problems: string[]) {
  const [pathname, hash] = href.split("#");
  if (!pathname) return;
  const target = fileFor(pathname);
  if (!target) {
    problems.push(`${from}: ${href} → no such file`);
    return;
  }
  if (hash && (target.endsWith(".html") || target.endsWith(".md"))) {
    const twin = htmlTwin(target);
    if (existsSync(twin) && !idsIn(twin).has(decodeURIComponent(hash))) problems.push(`${from}: ${href} → no #${hash}`);
  }
}

test("internal links in the built HTML resolve, anchors included", { skip: !existsSync(DIST) && "run npm run build first" }, () => {
  const problems: string[] = [];
  for (const file of files(DIST, ".html")) {
    const html = readFileSync(file, "utf8");
    for (const [, href] of html.matchAll(/\s(?:href|src)="(\/[^"]*)"/g)) {
      if (href.startsWith("//")) continue;
      check(href.replace(/&amp;/g, "&"), file.slice(DIST.length), problems);
    }
  }
  assert.deepEqual(problems, []);
});

test("links in the Markdown pages and llms.txt resolve", { skip: !existsSync(DIST) && "run npm run build first" }, () => {
  const problems: string[] = [];
  const markdown = [...files(join(DIST, "manual"), ".md"), join(DIST, "llms.txt"), join(DIST, "llms-full.txt")];
  for (const file of markdown) {
    const text = readFileSync(file, "utf8").replace(/```[\s\S]*?```/g, "");
    for (const [, href] of text.matchAll(/\]\((https:\/\/prowl\.cat\/[^)\s]*)/g)) {
      check(href.slice(SITE.length), file.slice(DIST.length), problems);
    }
  }
  assert.deepEqual(problems, []);
});
