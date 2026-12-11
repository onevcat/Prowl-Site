import assert from "node:assert/strict";
import { test } from "node:test";
import { absolutizeLinks, pageMarkdown, plainStates } from "./manual-markdown.ts";
// @ts-expect-error: plain ES module without type declarations
import { isKeyChord } from "./rehype-manual.mjs";

test("manual links point at the Markdown version of the page", () => {
  assert.equal(absolutizeLinks("[CLI](/manual/cli/)"), "[CLI](https://prowl.cat/manual/cli.md)");
  assert.equal(
    absolutizeLinks("[keys](/manual/reference/shortcuts/#views)"),
    "[keys](https://prowl.cat/manual/reference/shortcuts.md#views)",
  );
  assert.equal(absolutizeLinks("[home](/manual/)"), "[home](https://prowl.cat/llms.txt)");
  assert.equal(absolutizeLinks("[md](/manual/cli.md)"), "[md](https://prowl.cat/manual/cli.md)");
});

test("other site paths become absolute, and external links stay as they are", () => {
  assert.equal(
    absolutizeLinks('![shot](/images/shots/canvas.webp "Canvas")'),
    '![shot](https://prowl.cat/images/shots/canvas.webp "Canvas")',
  );
  assert.equal(absolutizeLinks("[gh](https://github.com/onevcat/Prowl)"), "[gh](https://github.com/onevcat/Prowl)");
  assert.equal(absolutizeLinks("[llms](/llms.txt)"), "[llms](https://prowl.cat/llms.txt)");
});

test("a page's Markdown has its title, description, body and a footer", () => {
  const md = pageMarkdown({ slug: "cli", title: "The prowl CLI", description: "Drive Prowl.", body: "See [x](/manual/canvas/)." }, "1.0");
  assert.match(md, /^# The prowl CLI\n\n> Drive Prowl\.\n\nSee \[x\]\(https:\/\/prowl\.cat\/manual\/canvas\.md\)\./);
  assert.match(md, /verified against Prowl 1\.0/);
});

test("key chords become keycaps, code does not", () => {
  for (const chord of ["⌘P", "⌘⇧Y", "⌘⌥⇧F", "⌥⌃↓", "⌘,", "⌘⇧[", "Esc", "↩", "⌘⌥↩", "⌘⌃G", "⌥⌃1"]) {
    assert.ok(isKeyChord(chord), chord);
  }
  for (const code of ["prowl list", "--json", "PROWL_PANE_ID", "⌘", "p7", "1…9", "k"]) {
    assert.ok(!isKeyChord(code), code);
  }
});

test("state badges turn back into plain words", () => {
  assert.equal(plainStates('| <span class="state state-blocked">Blocked</span> |'), "| **Blocked** |");
});
