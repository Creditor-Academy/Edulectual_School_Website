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

const GSC_TOKEN = /^[A-Za-z0-9_-]{8,128}$/;

/** Search Console content value only. Empty when missing or not a token. */
export function gscVerificationMeta(token) {
  const value = String(token || "").trim();
  if (!value || !GSC_TOKEN.test(value)) return "";
  return `<meta name="google-site-verification" content="${value}" />`;
}

export function siteUrlPlugin(siteUrl, gscToken = "") {
  const gsc = gscVerificationMeta(gscToken);
  if (String(gscToken || "").trim() && !gsc) {
    console.warn("VITE_GSC_VERIFICATION is not a Search Console token, so no meta tag was added.");
  }

  return {
    name: "site-url",
    transformIndexHtml(html) {
      const next = applySiteUrl(html, siteUrl);
      if (!gsc) return next;
      return next.replace("</head>", `  ${gsc}\n</head>`);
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
