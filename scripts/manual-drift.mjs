#!/usr/bin/env node
// Which manual pages may be out of date?
//
// Every page in src/content/manual declares `sources`: paths in the Prowl repository
// (files, or folders ending in "/") that it was verified against. This script diffs
// the Prowl repository from the baseline in src/content/manual/manual-baseline.json
// to HEAD and lists the pages whose sources changed, with the commits that changed them.
//
//   npm run manual:drift              # report
//   npm run manual:drift -- --bump    # after updating the pages: move the baseline to HEAD
//
// The Prowl checkout is, in order: $PROWL_REPO, ../Prowl, or a temporary clone of
// onevcat/Prowl (blob-less, so it is quick). PROWL_REF picks a branch for the clone.

import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const siteRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const manualRoot = path.join(siteRoot, "src", "content", "manual");
const baselinePath = path.join(manualRoot, "manual-baseline.json");
const bump = process.argv.includes("--bump");

const git = (cwd, ...args) =>
  execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 64 << 20 }).trim();

function prowlCheckout() {
  const candidates = [process.env.PROWL_REPO, path.resolve(siteRoot, "..", "Prowl")].filter(Boolean);
  for (const dir of candidates) {
    if (existsSync(path.join(dir, ".git"))) {
      return { dir, temporary: false };
    }
  }
  const dir = mkdtempSync(path.join(tmpdir(), "prowl-drift-"));
  const ref = process.env.PROWL_REF || "main";
  console.error(`Cloning onevcat/Prowl@${ref} into ${dir} …`);
  execFileSync("git", ["clone", "--quiet", "--filter=blob:none", "--no-checkout", "--branch", ref, "https://github.com/onevcat/Prowl.git", dir], {
    stdio: "inherit",
  });
  return { dir, temporary: true };
}

/** The `sources:` list of a page's frontmatter. */
function sourcesOf(file) {
  const text = readFileSync(file, "utf8");
  const front = text.match(/^---\n([\s\S]*?)\n---/);
  if (!front) return [];
  const block = front[1].match(/^sources:\s*\n((?:\s+-\s+.+\n?)+)/m);
  if (!block) return [];
  return block[1]
    .split("\n")
    .map((line) => line.replace(/^\s+-\s+/, "").replace(/^["']|["']$/g, "").trim())
    .filter(Boolean);
}

function pages(dir, prefix = "") {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) out.push(...pages(full, `${prefix}${name}/`));
    else if (name.endsWith(".md") && name !== "README.md") out.push({ slug: prefix + name.replace(/\.md$/, ""), file: full });
  }
  return out;
}

const covers = (source, changed) => (source.endsWith("/") ? changed.startsWith(source) : changed === source);

const { dir, temporary } = prowlCheckout();
try {
  const baseline = JSON.parse(readFileSync(baselinePath, "utf8"));
  const head = git(dir, "rev-parse", "HEAD");
  try {
    git(dir, "cat-file", "-e", `${baseline.commit}^{commit}`);
  } catch {
    throw new Error(`The baseline ${baseline.commit} is not in ${dir}. Fetch more history (git fetch --unshallow) and retry.`);
  }

  const all = pages(manualRoot).map((p) => ({ ...p, sources: sourcesOf(p.file) }));
  const missing = all.flatMap((p) =>
    p.sources.filter((s) => {
      try {
        git(dir, "cat-file", "-e", `HEAD:${s.replace(/\/$/, "")}`);
        return false;
      } catch {
        return true;
      }
    }).map((s) => `${p.slug}: ${s}`),
  );

  const changed = git(dir, "diff", "--name-only", `${baseline.commit}..HEAD`).split("\n").filter(Boolean);
  const commits = git(dir, "log", "--oneline", "--no-merges", `${baseline.commit}..HEAD`).split("\n").filter(Boolean);
  console.log(`Prowl ${baseline.commit.slice(0, 8)} (baseline, ${baseline.date}) → ${head.slice(0, 8)} (HEAD): ${commits.length} commits, ${changed.length} files changed.\n`);

  let stale = 0;
  for (const page of all) {
    const hits = changed.filter((c) => page.sources.some((s) => covers(s, c)));
    if (!hits.length) continue;
    stale += 1;
    console.log(`● ${page.slug}  (src/content/manual/${page.slug}.md)`);
    for (const file of hits) {
      const log = git(dir, "log", "--oneline", "--no-merges", `${baseline.commit}..HEAD`, "--", file).split("\n").filter(Boolean);
      console.log(`    ${file}`);
      for (const line of log.slice(0, 5)) console.log(`      ${line}`);
      if (log.length > 5) console.log(`      … ${log.length - 5} more`);
    }
  }
  if (!stale) console.log("No page's sources changed since the baseline.");

  const docsChanged = changed.filter((c) => c.startsWith("docs/") && !all.some((p) => p.sources.some((s) => covers(s, c))));
  if (docsChanged.length) {
    console.log("\nChanged in Prowl's docs/ but claimed by no page (a new feature?):");
    for (const file of docsChanged) console.log(`    ${file}`);
  }
  if (missing.length) {
    console.log("\nSources that no longer exist in Prowl (renamed or removed):");
    for (const line of missing) console.log(`    ${line}`);
  }

  if (bump) {
    const version = (() => {
      try {
        return git(dir, "show", "HEAD:App/Config/Project.xcconfig").match(/MARKETING_VERSION\s*=\s*(\S+)/)?.[1] ?? baseline.version;
      } catch {
        return baseline.version;
      }
    })();
    const date = new Date().toISOString().slice(0, 10);
    writeFileSync(baselinePath, JSON.stringify({ commit: head, date, version }, null, 2) + "\n");
    console.log(`\nBaseline moved to ${head.slice(0, 8)} (${version}, ${date}).`);
  } else if (stale || docsChanged.length) {
    console.log("\nUpdate those pages, then run `npm run manual:drift -- --bump`.");
  }
} catch (error) {
  console.error(`[manual:drift] ${error.message}`);
  process.exitCode = 1;
} finally {
  if (temporary) rmSync(dir, { recursive: true, force: true });
}
