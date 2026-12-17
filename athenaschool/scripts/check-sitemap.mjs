/**
 * Fail when sitemap, robots or canonical URLs drift from the real routes.
 * Run from athenaschool/: node scripts/check-sitemap.mjs
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { LEGACY_REDIRECTS, SITE_URL, pageUrl } from "../src/site.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFileSync(join(root, path), "utf8");

const errors = [];
const fail = (message) => errors.push(message);

const app = read("src/App.jsx");
const routePaths = new Set(
  [...app.matchAll(/path="([^"]+)"/g)].map((match) => match[1])
);

const sitemap = read("public/sitemap.xml");
const locs = [...sitemap.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((match) =>
  match[1].trim()
);

if (locs.length === 0) fail("sitemap.xml has no <loc> entries");

const seen = new Set();
for (const loc of locs) {
  let url;
  try {
    url = new URL(loc);
  } catch {
    fail(`sitemap loc is not a URL: ${loc}`);
    continue;
  }

  if (`${url.protocol}//${url.host}` !== SITE_URL) {
    fail(`sitemap loc is not on ${SITE_URL}: ${loc}`);
  }
  if (url.search || url.hash) fail(`sitemap loc has a query or hash: ${loc}`);

  const path = url.pathname;
  const expected = path === "/" ? `${SITE_URL}/` : pageUrl(path);
  if (loc !== expected) {
    fail(`sitemap loc breaks the trailing-slash rule (${expected}): ${loc}`);
  }
  if (seen.has(path)) fail(`sitemap lists ${path} more than once`);
  seen.add(path);

  if (LEGACY_REDIRECTS[path]) {
    fail(`sitemap lists ${path}, which redirects to ${LEGACY_REDIRECTS[path]}`);
  } else if (!routePaths.has(path)) {
    fail(`sitemap lists ${path}, which has no route in App.jsx`);
  }
}

for (const [from, to] of Object.entries(LEGACY_REDIRECTS)) {
  if (!routePaths.has(to)) fail(`redirect target ${to} (from ${from}) has no route`);
  if (!app.includes(`path="${from}"`) && !app.includes("LEGACY_REDIRECTS")) {
    fail(`App.jsx does not register a redirect for ${from}`);
  }
  for (const file of ["vercel.json", "render.yaml", "public/_redirects", "_redirects"]) {
    if (!read(file).includes(from)) fail(`${file} has no redirect for ${from}`);
  }
}

const robots = read("public/robots.txt");
const sitemapLine = `Sitemap: ${SITE_URL}/sitemap.xml`;
if (!robots.includes(sitemapLine)) {
  fail(`robots.txt is missing "${sitemapLine}"`);
}

const indexHtml = read("index.html");
const home = pageUrl("/");
for (const needle of [`href="${home}"`, `content="${home}"`]) {
  if (!indexHtml.includes(needle)) fail(`index.html is missing ${needle}`);
}

const banned = [
  /athenaschool\.in/i,
  /edulectualk12school\.in/i,
  /k12onlineschool\.edulectual\.com/i,
];
const scanned = [
  "src/site.js",
  "src/App.jsx",
  "src/components/SEO.jsx",
  "index.html",
  "public/robots.txt",
  "public/sitemap.xml",
  "public/_redirects",
  "_redirects",
  "vercel.json",
  "render.yaml",
];
for (const file of scanned) {
  const text = read(file);
  for (const pattern of banned) {
    if (pattern.test(text)) fail(`${file} still mentions ${pattern}`);
  }
}

if (!app.includes('from "./site"') && !app.includes("from './site'")) {
  fail("App.jsx does not import the shared site URL");
}
if (!read("src/components/SEO.jsx").includes('from "../site"')) {
  fail("SEO.jsx does not import the shared site URL");
}

if (errors.length) {
  console.error(`Sitemap check failed (${errors.length}):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(
  `Sitemap check passed: ${locs.length} URLs on ${SITE_URL}, each path is a real route.`
);
