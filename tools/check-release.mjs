// Run after `npm run build`, before any push: `npm run check:release`.
// It reads the static export in out/ and fails when the site isn't ready to go live:
//   - a placeholder the owner must fill in is still on a page (the privacy policy's effective date);
//   - a required page or file is missing (the five routes, the 404 page, app-ads.txt, .nojekyll, robots.txt,
//     the sitemap and the two link-preview images);
//   - an internal link or asset points at a file that isn't in the export;
//   - a page asks a third-party server for something at load time.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const OUT = new URL("../out/", import.meta.url).pathname;
const PLACEHOLDERS = ["[EFFECTIVE DATE"];
const REQUIRED = [
  "index.html",
  "honkaroo/index.html",
  "honkaroo/support/index.html",
  "honkaroo/privacy/index.html",
  "press/index.html",
  "app-ads.txt",
  ".nojekyll",
  "404.html",
  "robots.txt",
  "sitemap.xml",
  "og/mintcab-games.png",
  "og/honkaroo.png",
];

if (!existsSync(OUT)) {
  console.error("No out/ folder. Run `npm run build` first.");
  process.exit(1);
}

const problems = [];
const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
const pages = walk(OUT).filter((p) => p.endsWith(".html"));

for (const f of REQUIRED) if (!existsSync(join(OUT, f))) problems.push(`missing: ${f}`);

const ads = existsSync(join(OUT, "app-ads.txt")) ? readFileSync(join(OUT, "app-ads.txt"), "utf8") : "";
if (!/^google\.com, pub-\d+, DIRECT, f08c47fec0942fa0\s*$/m.test(ads)) problems.push("app-ads.txt does not hold the AdMob publisher line");

const robots = existsSync(join(OUT, "robots.txt")) ? readFileSync(join(OUT, "robots.txt"), "utf8") : "";
if (!/^Allow: \/\s*$/m.test(robots) || !/^Sitemap: https:\/\/\S+\/sitemap\.xml\s*$/m.test(robots)) problems.push("robots.txt must allow everything and name the sitemap");

const resolves = (url) => {
  const path = decodeURIComponent(url.split(/[?#]/)[0]);
  const target = join(OUT, path);
  if (path.endsWith("/")) return existsSync(join(target, "index.html"));
  return existsSync(target) || existsSync(`${target}.html`) || existsSync(join(target, "index.html"));
};

for (const page of pages) {
  const html = readFileSync(page, "utf8");
  const where = relative(OUT, page);
  for (const ph of PLACEHOLDERS) if (html.includes(ph)) problems.push(`${where}: placeholder still present: ${ph}…`);
  for (const [, attr, url] of html.matchAll(/\s(href|src)="([^"]+)"/g)) {
    if (url.startsWith("/") && !url.startsWith("//") && !resolves(url)) problems.push(`${where}: broken ${attr}: ${url}`);
    // Outgoing links are fine; anything the page loads by itself must come from the site.
    if (attr === "src" && /^(https?:)?\/\//.test(url)) problems.push(`${where}: third-party request: ${url}`);
  }
  // <link> tags the browser fetches by itself (styles, preloads, icons, preconnects) must stay on the site.
  for (const [tag] of html.matchAll(/<link\b[^>]*>/g)) {
    const rel = /\srel="([^"]+)"/.exec(tag)?.[1] ?? "";
    const href = /\shref="([^"]+)"/.exec(tag)?.[1] ?? "";
    const fetched = /\b(stylesheet|preload|modulepreload|icon|apple-touch-icon|preconnect|dns-prefetch|manifest)\b/.test(rel);
    if (fetched && /^(https?:)?\/\//.test(href)) problems.push(`${where}: third-party <link rel="${rel}">: ${href}`);
  }
}

if (problems.length) {
  console.error(`Not ready to go live (${problems.length}):`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log(`Ready: ${pages.length} pages checked, no placeholders, no broken links, no third-party requests.`);
