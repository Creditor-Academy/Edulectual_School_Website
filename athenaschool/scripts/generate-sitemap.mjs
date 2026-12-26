// Writes public/sitemap.xml from canonical public routes in App.jsx (excluding ALIASES).
import fs from "node:fs";
import path from "node:path";
import { ALIASES } from "../src/seo/routeMeta.js";

const priority = (p) => {
  if (p === "/") return "1.0";
  if (["/apply-now", "/fees", "/programmes", "/pathway"].includes(p)) return "0.9";
  if (["/privacy", "/terms", "/refunds", "/safeguarding", "/blog"].includes(p)) return "0.3";
  return "0.8";
};

const appSource = fs.readFileSync(path.join(process.cwd(), "src/App.jsx"), "utf8");
const routes = [...new Set([...appSource.matchAll(/path="([^"]+)"/g)].map((match) => match[1]))]
  .filter((route) => route !== "*" && !Object.prototype.hasOwnProperty.call(ALIASES, route))
  .sort((a, b) => (a === "/" ? -1 : b === "/" ? 1 : a.localeCompare(b)));

const urls = routes.map(
  (p) =>
    "  <url>\n    <loc>%SITE_URL%" + (p === "/" ? "/" : p) + "</loc>\n    <changefreq>" +
    (p === "/" ? "weekly" : "monthly") + "</changefreq>\n    <priority>" + priority(p) + "</priority>\n  </url>"
);

const xml =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.join("\n") +
  "\n</urlset>\n";

const outPath = path.join(process.cwd(), "public/sitemap.xml");
const existing = fs.existsSync(outPath) ? fs.readFileSync(outPath, "utf8") : "";
if (existing.replace(/\r\n/g, "\n") !== xml) {
  fs.writeFileSync(outPath, xml);
}
console.log("Sitemap written: " + routes.length + " URLs.");
