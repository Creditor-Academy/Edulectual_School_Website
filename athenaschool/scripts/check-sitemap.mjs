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

// Every canonical page in routeMeta must be in the sitemap, and alias routes must stay out.
const { ALIASES, ROUTE_META } = await import("../src/seo/routeMeta.js");
const notListed = ROUTE_META.map((m) => m.path).filter((p) => !locations.includes(p));
if (notListed.length > 0) {
  console.error("Pages in routeMeta.js but not in the sitemap:", notListed.join(", "));
  process.exit(1);
}

const canonicalRoutes = [...routes].filter((pathname) => !Object.prototype.hasOwnProperty.call(ALIASES, pathname));
const omitted = canonicalRoutes.filter((pathname) => !locations.includes(pathname));
const aliasListed = locations.filter((pathname) => Object.prototype.hasOwnProperty.call(ALIASES, pathname));
const missing = locations.filter((pathname) => !routes.has(pathname));
const duplicates = locations.filter((pathname, index) => locations.indexOf(pathname) !== index);

if (omitted.length > 0 || aliasListed.length > 0 || missing.length > 0 || duplicates.length > 0) {
  if (omitted.length > 0) {
    console.error("Canonical routes missing from sitemap.xml:");
    for (const pathname of omitted) console.error(`  ${pathname}`);
  }
  if (aliasListed.length > 0) {
    console.error("Alias routes should not be in sitemap.xml:");
    for (const pathname of aliasListed) console.error(`  ${pathname}`);
  }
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
