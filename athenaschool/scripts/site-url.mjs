import fs from "node:fs";
import path from "node:path";

import { normalizeSiteUrl } from "../src/config/site.js";

// Placeholder used in HTML, robots.txt and sitemap.xml
export const SITE_URL_TOKEN = "%SITE_URL%";

// Official production website URL
export const SITE_URL = "https://www.edulectual.com";

/**
 * Resolve the website URL from environment variables.
 */
export function resolveSiteUrl(env = {}) {
  const configuredUrl =
    env.VITE_SITE_URL ||
    process.env.VITE_SITE_URL ||
    SITE_URL;

  return normalizeSiteUrl(configuredUrl);
}

/**
 * Replace all SITE_URL placeholders with the configured URL.
 */
export function applySiteUrl(text, siteUrl) {
  if (!siteUrl) {
    throw new Error("SITE_URL is not configured.");
  }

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

    // Replace placeholders in index.html
    transformIndexHtml(html) {
      const next = applySiteUrl(html, siteUrl);
      if (!gsc) return next;
      return next.replace("</head>", `  ${gsc}\n</head>`);
    },

    // Replace placeholders in robots.txt and sitemap.xml
    configureServer(server) {
      const publicDir = server.config.publicDir;

      server.middlewares.use((req, res, next) => {
        const pathname = (req.url || "").split("?")[0];

        if (
          pathname !== "/robots.txt" &&
          pathname !== "/sitemap.xml"
        ) {
          return next();
        }

        const filePath = path.join(
          publicDir,
          pathname.slice(1)
        );

        fs.readFile(filePath, "utf8", (error, content) => {
          if (error) {
            return next();
          }

          const updatedContent = applySiteUrl(
            content,
            siteUrl
          );

          res.statusCode = 200;

          res.setHeader(
            "Content-Type",
            pathname.endsWith(".xml")
              ? "application/xml; charset=utf-8"
              : "text/plain; charset=utf-8"
          );

          res.end(updatedContent);
        });
      });
    },

    // Replace placeholders in production build files
    async closeBundle() {
      const outputDir = path.resolve(process.cwd(), "dist");

      const files = ["robots.txt", "sitemap.xml"];

      for (const file of files) {
        const filePath = path.join(outputDir, file);

        if (!fs.existsSync(filePath)) {
          console.warn(`${file} not found in dist.`);
          continue;
        }

        const content = await fs.promises.readFile(
          filePath,
          "utf8"
        );

        const updatedContent = applySiteUrl(
          content,
          siteUrl
        );

        await fs.promises.writeFile(
          filePath,
          updatedContent,
          "utf8"
        );

        console.log(`${file} updated with ${siteUrl}`);
      }

      console.log(
        "Production SEO URL replacement completed successfully."
      );
    },
  };
}
