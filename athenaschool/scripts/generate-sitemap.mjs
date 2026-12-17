import fs from "node:fs";
import path from "node:path";
import { readPublicRoutes } from "./routes.mjs";

const root = process.cwd();
const routes = readPublicRoutes(root);

function xml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

const urls = routes
  .map((route) => {
    const loc = route === "/" ? "%SITE_URL%/" : `%SITE_URL%${route}`;
    const priority = route === "/" ? "1.0" : "0.7";
    const changefreq = route === "/" ? "weekly" : "monthly";
    return `  <url>
    <loc>${xml(loc)}</loc>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
  })
  .join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

const destination = path.join(root, "public/sitemap.xml");
fs.writeFileSync(destination, sitemap);
console.log(`Wrote ${routes.length} public routes to public/sitemap.xml.`);
