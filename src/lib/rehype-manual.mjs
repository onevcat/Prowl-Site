// Rehype plugin for the manual (src/content/manual). It keeps the Markdown plain,
// so the same files read well as raw text for agents, and adds the site's
// presentation on top:
//
// - `> [!NOTE]`, `> [!TIP]`, `> [!WARNING]` blockquotes (GitHub alert syntax) become callouts;
// - inline code that is a key chord, such as `⌘⇧Y` or `Esc`, becomes <kbd>;
// - an image alone in a paragraph becomes a <figure>, captioned by its title;
// - headings get a hover anchor, wide tables scroll, external links open a new tab.
import path from "node:path";
import { visit } from "unist-util-visit";

const CALLOUTS = {
  NOTE: "Note",
  TIP: "Tip",
  IMPORTANT: "Important",
  WARNING: "Warning",
  CAUTION: "Caution",
};

const NAMED_KEYS = new Set(["Esc", "↩", "⌫", "⇥", "Tab", "Space", "Return", "Delete", "↑", "↓", "←", "→"]);

/** True for `⌘P`, `⌘⌥↩`, `⌃1`, `⌘+`, `Esc`, `↩`: a key chord, not code. */
export function isKeyChord(text) {
  const value = text.trim();
  if (NAMED_KEYS.has(value)) return true;
  return /^[⌘⌥⌃⇧]{1,4}(?:[A-Za-z0-9]|F\d{1,2}|[↩⌫⇥↑↓←→,.\-+=[\]/\\;'`]|Esc|Space|Tab|Return)$/.test(value);
}

export default function rehypeManual({ contentRoot }) {
  const root = path.resolve(contentRoot);

  return (tree, file) => {
    const filePath = file.path || file.history?.[0];
    if (!filePath || path.relative(root, filePath).startsWith("..")) return;

    visit(tree, "element", (node, index, parent) => {
      if (node.tagName === "a" && typeof node.properties?.href === "string") {
        if (/^https?:/.test(node.properties.href)) {
          node.properties.target = "_blank";
          node.properties.rel = "noopener";
        }
        return;
      }

      if (node.tagName === "code" && parent?.tagName !== "pre") {
        const text = textOf(node);
        if (isKeyChord(text)) {
          node.tagName = "kbd";
          node.properties = {};
        }
        return;
      }

      if (/^h[2-4]$/.test(node.tagName) && node.properties?.id) {
        node.children.push({
          type: "element",
          tagName: "a",
          properties: { className: ["heading-anchor"], href: "#" + node.properties.id, "aria-label": "Link to this section" },
          children: [{ type: "text", value: "#" }],
        });
        return;
      }

      if (!parent || typeof index !== "number") return;

      if (node.tagName === "table") {
        parent.children[index] = element("div", { className: ["table-wrap"] }, [node]);
        return "skip";
      }

      if (node.tagName === "blockquote") {
        const callout = calloutOf(node);
        if (callout) parent.children[index] = callout;
        return;
      }

      if (node.tagName === "p") {
        const meaningful = node.children.filter((c) => !(c.type === "text" && !c.value.trim()));
        if (meaningful.length === 1 && meaningful[0].tagName === "img") {
          const img = meaningful[0];
          const caption = img.properties.title;
          delete img.properties.title;
          img.properties.loading = "lazy";
          img.properties.decoding = "async";
          const children = [img];
          if (caption) children.push(element("figcaption", {}, [{ type: "text", value: String(caption) }]));
          // Phone screenshots are tall: they get a narrower frame.
          const phone = /\/images\/shots\/mirror-/.test(String(img.properties.src ?? ""));
          const className = phone ? ["doc-figure", "doc-figure-phone"] : ["doc-figure"];
          parent.children[index] = element("figure", { className }, children);
          return "skip";
        }
      }
    });
  };
}

/** `> [!TIP]\n> text` → <aside class="callout callout-tip">. Returns null for an ordinary quote. */
function calloutOf(blockquote) {
  const first = blockquote.children.find((c) => c.type === "element");
  if (!first || first.tagName !== "p") return null;
  const lead = first.children[0];
  if (!lead || lead.type !== "text") return null;
  const match = lead.value.match(/^\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*/);
  if (!match) return null;
  const kind = match[1];
  lead.value = lead.value.slice(match[0].length);
  // Drop the line break that follows the marker.
  if (!lead.value && first.children[1]?.tagName === "br") first.children.splice(1, 1);
  if (!lead.value) first.children.shift();
  while (first.children[0]?.type === "text" && !first.children[0].value.trim()) first.children.shift();
  const body = blockquote.children.filter((c) => !(c === first && c.children.length === 0));
  return element("aside", { className: ["callout", `callout-${kind.toLowerCase()}`] }, [
    element("p", { className: ["callout-label"] }, [{ type: "text", value: CALLOUTS[kind] }]),
    ...body,
  ]);
}

function element(tagName, properties, children) {
  return { type: "element", tagName, properties, children };
}

function textOf(node) {
  if (node.type === "text") return node.value;
  return (node.children || []).map(textOf).join("");
}
