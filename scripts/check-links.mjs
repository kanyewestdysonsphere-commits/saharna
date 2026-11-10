// Checks a finished build: every internal link, image and script must point at a file that exists.
// Usage: node scripts/check-links.mjs [dist]
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(process.argv[2] ?? "dist");
const pages = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (name.endsWith(".html")) pages.push(path);
  }
})(root);

const exists = (url) => {
  const clean = decodeURIComponent(url.split(/[?#]/)[0]);
  const file = join(root, clean);
  return existsSync(file) && (statSync(file).isFile() || existsSync(join(file, "index.html")));
};

const broken = new Map();
for (const page of pages) {
  const html = readFileSync(page, "utf8");
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"/][^"]*|\/)"/g)) {
    if (!exists(url)) broken.set(`${url}  ←  ${page.slice(root.length)}`, true);
  }
}
for (const line of broken.keys()) console.log("BROKEN", line);
console.log(`${pages.length} pages, ${broken.size} broken links`);
process.exit(broken.size ? 1 : 0);
