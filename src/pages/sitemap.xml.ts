// The sitemap, written by hand like silentsilo.com's: every page, nothing
// else. lastmod is the date of the last commit that changed the page's own
// file, or the build date where the build has no git history.
import { execFileSync } from "node:child_process";
import { SITE } from "../links";

const PAGES: [path: string, file: string][] = [
  ["", "index"],
  ["search", "search"],
  ["faq", "faq"],
  ["privacy", "privacy"],
  ["security", "security"],
  ["who", "who"],
  ["legal", "legal"],
];

const today = new Date().toISOString().slice(0, 10);
function lastmod(file: string) {
  try {
    const d = execFileSync("git", ["log", "-1", "--format=%cs", "--", `src/pages/${file}.astro`], { encoding: "utf8" }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : today;
  } catch {
    return today;
  }
}

export function GET() {
  const urls = PAGES.map(([p, file]) => {
    const loc = p ? `${SITE}/${p}/` : `${SITE}/`;
    const priority = p ? "0.7" : "1.0";
    return `  <url><loc>${loc}</loc><lastmod>${lastmod(file)}</lastmod><changefreq>monthly</changefreq><priority>${priority}</priority></url>`;
  }).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
}
