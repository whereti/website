// Draws public/og.png (1200x630, the card shown when a link is shared) and
// public/icon-180.png (Apple touch icon) from SVG with sharp. Run with
// `npm run og` after changing the logo or the tagline; both files are
// committed, so the build does not need sharp.
import sharp from "sharp";
import { readFile, writeFile } from "node:fs/promises";

const icon = await readFile(new URL("../public/icon.svg", import.meta.url), "utf8");
const iconData = Buffer.from(icon).toString("base64");

// The site's look: an index card. White, blue rules, a red margin line, ink,
// the highlighter yellow. Drawn with Segoe UI, the system font closest to
// the site's IBM Plex (sharp only sees installed fonts).
const sans = "IBM Plex Sans, Segoe UI, Arial, sans-serif";
const lines = Array.from({ length: 19 }, (_, i) => `<line x1="0" x2="1200" y1="${32 * i + 28}" y2="${32 * i + 28}" stroke="#4078d2" stroke-opacity="0.15"/>`).join("");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#ffffff"/>
  ${lines}
  <line x1="64" x2="64" y1="0" y2="630" stroke="#e24c44" stroke-opacity="0.6" stroke-width="2"/>
  <image href="data:image/svg+xml;base64,${iconData}" x="104" y="68" width="80" height="80"/>
  <text x="204" y="128" font-family="${sans}" font-size="50" font-weight="700" fill="#15171c" letter-spacing="-1.5">where<tspan font-style="italic" fill="#e8590c">ti</tspan></text>
  <text x="100" y="320" font-family="${sans}" font-size="118" font-weight="700" fill="#15171c" letter-spacing="-5">Find any file</text>
  <rect x="134" y="378" width="600" height="66" fill="#ffd65a" transform="skewX(-6)"/>
  <text x="100" y="432" font-family="${sans}" font-style="italic" font-size="118" font-weight="700" fill="#15171c" letter-spacing="-5">as you type.</text>
  <text x="104" y="548" font-family="${sans}" font-size="30" fill="#4c5260">By name, by the words inside, by place · Free, open source · Windows</text>
</svg>`;

await writeFile(new URL("../public/og.png", import.meta.url), await sharp(Buffer.from(svg)).png().toBuffer());
await writeFile(
  new URL("../public/icon-180.png", import.meta.url),
  await sharp(Buffer.from(icon), { density: 300 }).resize(180, 180).png().toBuffer(),
);
console.log("public/og.png and public/icon-180.png written");
