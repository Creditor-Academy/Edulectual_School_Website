// Build-time prerender: renders every route in src/App.jsx to real HTML so search engines
// and social crawlers get each page's own content, title, description, canonical and
// JSON-LD without running JavaScript. Run after "vite build" and the SSR build.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { ALIASES, ROUTE_META } from "../src/seo/routeMeta.js";

const root = process.cwd();
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

function findEntry(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const found = findEntry(full);
      if (found) return found;
    } else if (/^entry-server.*\.m?js$/.test(entry.name)) {
      return full;
    }
  }
  return null;
}
const entryFile = findEntry(ssrDir);
if (!entryFile) throw new Error("The SSR entry is missing from dist-ssr. Run the SSR build first.");
const { render } = await import(pathToFileURL(entryFile).href);

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

// Same list the sitemap check uses: every path="..." in App.jsx, minus the catch-all.
const appSource = fs.readFileSync(path.join(root, "src/App.jsx"), "utf8");
const routes = [...new Set([...appSource.matchAll(/path="([^"]+)"/g)].map((m) => m[1]))].filter((p) => p !== "*");

// Static defaults in index.html are replaced by the per-route tags from Helmet.
function stripDefaults(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>/i, "")
    .replace(/<meta\b[^>]*data-default-seo="true"[^>]*>/gi, "")
    .replace(/<link\b[^>]*data-default-canonical="true"[^>]*>/gi, "");
}

function build(htmlBody, head, status) {
  let html = stripDefaults(template);
  html = html.replace("</head>", "  " + head + "\n</head>");
  html = html.replace(/<div id="root">[\s\S]*?<\/div>\s*<\/body>/i, () =>
    '<div id="root" data-prerendered="' + status + '">' + htmlBody + "</div>\n</body>"
  );
  if (!html.includes("data-prerendered")) throw new Error("Could not place prerendered HTML in the template.");
  return html;
}

function outFile(route) {
  return route === "/" ? path.join(dist, "index.html") : path.join(dist, route.slice(1), "index.html");
}

const problems = [];
let written = 0;
for (const route of routes) {
  const { html, head } = await render(route);
  if (/Something went wrong/.test(html)) problems.push(route + " rendered the error screen");
  const file = outFile(route);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, build(html, head, "true"));
  written += 1;
}

// A real 404 page. The server returns it with status 404 (see deploy/nginx.conf).
const notFound = await render("/page-not-found");
fs.writeFileSync(path.join(dist, "404.html"), build(notFound.html, notFound.head, "true"));

const missingMeta = routes.filter((r) => r !== "/" && !ALIASES[r] && !ROUTE_META.some((m) => m.path === r));
if (missingMeta.length) problems.push("Routes with no SEO entry: " + missingMeta.join(", "));

if (problems.length) {
  console.error("Prerender problems:\n  " + problems.join("\n  "));
  process.exit(1);
}
console.log("Prerendered " + written + " routes plus 404.html.");
