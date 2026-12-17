import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const appSource = fs.readFileSync(path.join(root, "src/App.jsx"), "utf8");
const sitemap = fs.readFileSync(path.join(root, "public/sitemap.xml"), "utf8");

const routes = new Set();
for (const match of appSource.matchAll(/path="([^"]+)"/g)) {
  if (match[1] !== "*") routes.add(match[1]);
}

const locations = [];
for (const match of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const raw = match[1].trim();
  const pathOnly = raw
    .replace(/^%SITE_URL%/, "")
    .replace(/^https?:\/\/[^/]+/i, "");
  const pathname = pathOnly === "" ? "/" : pathOnly;
  locations.push(pathname.startsWith("/") ? pathname.replace(/\/+$/, "") || "/" : `/${pathname}`);
}

const missing = locations.filter((pathname) => !routes.has(pathname));
const duplicates = locations.filter((pathname, index) => locations.indexOf(pathname) !== index);

if (missing.length > 0 || duplicates.length > 0) {
  if (missing.length > 0) {
    console.error("Sitemap URLs with no route in App.jsx:");
    for (const pathname of missing) console.error(`  ${pathname}`);
  }
  if (duplicates.length > 0) {
    console.error("Duplicate sitemap URLs:");
    for (const pathname of new Set(duplicates)) console.error(`  ${pathname}`);
  }
  process.exit(1);
}

console.log(`Sitemap OK: ${locations.length} URLs match routes in App.jsx.`);
