import fs from "node:fs";
import path from "node:path";
import { readPublicRoutes } from "./routes.mjs";

const root = process.cwd();
const routes = readPublicRoutes(root);
const sitemap = fs.readFileSync(path.join(root, "public/sitemap.xml"), "utf8");

const locations = [];
for (const match of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const raw = match[1].trim();
  const pathOnly = raw.replace(/^%SITE_URL%/, "").replace(/^https?:\/\/[^/]+/i, "");
  const pathname = pathOnly === "" ? "/" : pathOnly;
  locations.push(pathname.startsWith("/") ? pathname.replace(/\/+$/, "") || "/" : `/${pathname}`);
}

const routeSet = new Set(routes);
const locationSet = new Set(locations);
const missing = routes.filter((pathname) => !locationSet.has(pathname));
const unknown = locations.filter((pathname) => !routeSet.has(pathname));
const duplicates = locations.filter((pathname, index) => locations.indexOf(pathname) !== index);

if (missing.length || unknown.length || duplicates.length) {
  if (missing.length) {
    console.error("Routes missing from sitemap.xml:");
    for (const pathname of missing) console.error(`  ${pathname}`);
  }
  if (unknown.length) {
    console.error("Sitemap URLs with no route in App.jsx:");
    for (const pathname of unknown) console.error(`  ${pathname}`);
  }
  if (duplicates.length) {
    console.error("Duplicate sitemap URLs:");
    for (const pathname of new Set(duplicates)) console.error(`  ${pathname}`);
  }
  process.exit(1);
}

console.log(`Sitemap OK: ${locations.length} URLs match routes in App.jsx.`);
