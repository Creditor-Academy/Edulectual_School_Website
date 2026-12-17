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

const GTM_ID = /^GTM-[A-Z0-9]+$/;
const GSC_TOKEN = /^[A-Za-z0-9_-]{8,128}$/;

/** Search Console content value only. Empty when missing or not a token. */
export function gscVerificationMeta(token) {
  const value = String(token || "").trim();
  if (!value || !GSC_TOKEN.test(value)) return "";
  return `<meta name="google-site-verification" content="${value}" />`;
}

/** Official container snippet. Empty when the id is missing or not a container id. */
export function gtmSnippet(id) {
  const containerId = String(id || "").trim();
  if (!GTM_ID.test(containerId)) return { head: "", body: "" };

  const head = `<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${containerId}');</script>
<!-- End Google Tag Manager -->`;

  const body = `<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${containerId}"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->`;

  return { head, body };
}

export function siteUrlPlugin(siteUrl, gtmId = "", gscToken = "") {
  const gtm = gtmSnippet(gtmId);
  const gsc = gscVerificationMeta(gscToken);
  if (String(gtmId || "").trim() && !gtm.head) {
    console.warn("VITE_GTM_ID is not a GTM container ID, so no tag was added.");
  }
  if (String(gscToken || "").trim() && !gsc) {
    console.warn("VITE_GSC_VERIFICATION is not a Search Console token, so no meta tag was added.");
  }

  return {
    name: "site-url",
    transformIndexHtml(html) {
      let next = applySiteUrl(html, siteUrl);
      if (gsc) next = next.replace("</head>", `${gsc}\n</head>`);
      if (!gtm.head) return next;
      next = next.replace("</head>", `${gtm.head}\n</head>`);
      next = next.replace("<body>", `<body>\n${gtm.body}`);
      return next;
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
