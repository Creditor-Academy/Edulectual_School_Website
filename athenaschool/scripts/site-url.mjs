import fs from "node:fs";
import path from "node:path";
import { normalizeSiteUrl } from "../src/config/site.js";

export const SITE_URL_TOKEN = "%SITE_URL%";

export function resolveSiteUrl(env = {}) {
  return normalizeSiteUrl(env.VITE_SITE_URL || process.env.VITE_SITE_URL);
}

export function applySiteUrl(text, siteUrl) {
  return String(text).split(SITE_URL_TOKEN).join(siteUrl);
}

export function siteUrlPlugin(siteUrl) {
  return {
    name: "site-url",
    transformIndexHtml(html) {
      return applySiteUrl(html, siteUrl);
    },
    configureServer(server) {
      const publicDir = server.config.publicDir;
      server.middlewares.use((req, res, next) => {
        const pathname = (req.url || "").split("?")[0];
        if (pathname !== "/robots.txt" && pathname !== "/sitemap.xml") return next();

        const filePath = path.join(publicDir, pathname.slice(1));
        fs.readFile(filePath, "utf8", (error, text) => {
          if (error) return next();
          res.setHeader(
            "Content-Type",
            pathname.endsWith(".xml")
              ? "application/xml; charset=utf-8"
              : "text/plain; charset=utf-8"
          );
          res.end(applySiteUrl(text, siteUrl));
        });
      });
    },
  };
}
