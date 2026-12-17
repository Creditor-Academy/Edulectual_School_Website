// Writes public/sitemap.xml from src/seo/routeMeta.js, so the sitemap lists exactly the
// main (canonical) pages and never an alias, redirect or missing route.
import fs from "node:fs";
import path from "node:path";
import { ROUTE_META } from "../src/seo/routeMeta.js";

const priority = (p) => {
  if (p === "/") return "1.0";
  if (["/apply-now", "/fees", "/programmes", "/pathway"].includes(p)) return "0.9";
  if (["/privacy", "/terms", "/refunds", "/safeguarding", "/blog"].includes(p)) return "0.3";
  return "0.8";
};

const urls = ROUTE_META.map(
  ({ path: p }) =>
    "  <url>\n    <loc>%SITE_URL%" + (p === "/" ? "/" : p) + "</loc>\n    <changefreq>" +
    (p === "/" ? "weekly" : "monthly") + "</changefreq>\n    <priority>" + priority(p) + "</priority>\n  </url>"
);

const xml =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.join("\n") +
  "\n</urlset>\n";

fs.writeFileSync(path.join(process.cwd(), "public/sitemap.xml"), xml);
console.log("Sitemap written: " + ROUTE_META.length + " URLs.");
