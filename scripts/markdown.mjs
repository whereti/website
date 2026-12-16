// After `astro build`: writes an index.md next to every page's index.html,
// the page's main text in Markdown, for AI tools that ask for Markdown
// (nginx serves it when a request sends Accept: text/markdown, and each page
// points to it in a Link header). llms.txt lists them.
import { readFile, writeFile, readdir } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import TurndownService from "turndown";
import { gfm } from "turndown-plugin-gfm";

const SITE = "https://whereti.com";
const dist = new URL("../dist/", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");

async function pages(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await pages(p)));
    else if (e.name === "index.html") out.push(p);
  }
  return out;
}

const td = new TurndownService({ headingStyle: "atx", codeBlockStyle: "fenced", bulletListMarker: "-" });
td.use(gfm);
// What is there for the eye only: icons, the sample-file search, the side
// list of sections, decorations.
td.remove((node) => {
  if (["SCRIPT", "STYLE", "SVG", "BUTTON", "INPUT", "IMG"].includes(node.nodeName)) return true;
  if (node.getAttribute?.("aria-hidden") === "true") return true;
  if (node.hasAttribute?.("data-demo")) return true;
  const cls = node.getAttribute?.("class") ?? "";
  return /\b(toc|skip|stamp|ico)\b/.test(cls);
});
// <details>: the question as a heading, then its answer.
td.addRule("summary", { filter: "summary", replacement: (c) => `\n\n### ${c.trim()}\n\n` });
// Short facts drawn side by side on the page: one line, with separators.
td.addRule("facts", {
  filter: (node) => /\bmargin-facts\b/.test(node.getAttribute?.("class") ?? ""),
  replacement: (_c, node) => `\n\n${[...node.childNodes].map((x) => x.textContent.trim()).filter(Boolean).join(" · ")}\n\n`,
});
// The numbers, drawn with dotted leaders: "- To search millions of names: 1 ms".
td.addRule("ledger", {
  filter: (node) => /\bledger-row\b/.test(node.getAttribute?.("class") ?? ""),
  replacement: (_c, node) => {
    const [label, , value] = [...node.childNodes].filter((x) => x.nodeType === 1).map((x) => x.textContent.trim());
    return `\n- ${label}: ${value}\n`;
  },
});
// A | inside a table cell would end the cell.
td.addRule("cellCode", {
  filter: (node) => {
    if (node.nodeName !== "CODE") return false;
    for (let p = node.parentNode; p; p = p.parentNode) if (p.nodeName === "TD" || p.nodeName === "TH") return true;
    return false;
  },
  replacement: (c) => "`" + c.replace(/\|/g, "\\|") + "`",
});

const attr = (html, re) => (re.exec(html)?.[1] ?? "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'");

let n = 0;
for (const file of await pages(dist)) {
  const html = await readFile(file, "utf8");
  const main = /<main[^>]*>([\s\S]*?)<\/main>/.exec(html)?.[1];
  if (!main) continue;
  const path = "/" + relative(dist, file).split(sep).join("/").replace(/index\.html$/, "");
  const title = attr(html, /<title>([^<]*)<\/title>/);
  const description = attr(html, /<meta name="description" content="([^"]*)"/);
  const md = td
    .turndown(main)
    .replace(/\]\(\//g, `](${SITE}/`) // links work outside the site too
    .replace(/\]\(#/g, `](${SITE}${path}#`)
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  const head = `---\ntitle: ${JSON.stringify(title)}\ndescription: ${JSON.stringify(description)}\nurl: ${SITE}${path}\n---\n\n`;
  await writeFile(file.replace(/index\.html$/, "index.md"), head + md + "\n");
  n++;
}
console.log(`markdown: ${n} pages`);
