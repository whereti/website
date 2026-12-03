// Draws public/og.png (1200x630, the card shown when a link is shared) and
// public/icon-180.png (Apple touch icon) from SVG with sharp. Run with
// `npm run og` after changing the logo or the tagline; both files are
// committed, so the build does not need sharp.
import sharp from "sharp";
import { readFile, writeFile } from "node:fs/promises";

const icon = await readFile(new URL("../public/icon.svg", import.meta.url), "utf8");
const iconData = Buffer.from(icon).toString("base64");

// The site's look: warm paper, ink, a serif, and the highlighter yellow.
const serif = "Instrument Serif, Georgia, Times New Roman, serif";
const sans = "Segoe UI, Inter, Arial, sans-serif";
const lines = Array.from({ length: 19 }, (_, i) => `<line x1="0" x2="1200" y1="${34 * i + 20}" y2="${34 * i + 20}" stroke="#1b1912" stroke-opacity="0.05"/>`).join("");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#f6f3ea"/>
  ${lines}
  <image href="data:image/svg+xml;base64,${iconData}" x="80" y="72" width="88" height="88"/>
  <text x="188" y="140" font-family="${serif}" font-size="64" fill="#1b1912">where<tspan font-style="italic" fill="#e8590c">ti</tspan></text>
  <text x="80" y="330" font-family="${serif}" font-size="112" fill="#1b1912" letter-spacing="-2">Find any file</text>
  <rect x="118" y="390" width="600" height="62" fill="#ffd65a" transform="skewX(-6)"/>
  <text x="80" y="440" font-family="${serif}" font-style="italic" font-size="112" fill="#1b1912" letter-spacing="-2">as you type.</text>
  <text x="80" y="548" font-family="${sans}" font-size="30" fill="#59544a">By name, by the words inside, by place · Free, open source · Windows</text>
</svg>`;

await writeFile(new URL("../public/og.png", import.meta.url), await sharp(Buffer.from(svg)).png().toBuffer());
await writeFile(
  new URL("../public/icon-180.png", import.meta.url),
  await sharp(Buffer.from(icon), { density: 300 }).resize(180, 180).png().toBuffer(),
);
console.log("public/og.png and public/icon-180.png written");
