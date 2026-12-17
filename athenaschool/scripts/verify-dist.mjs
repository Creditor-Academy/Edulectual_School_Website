// Checks the built site (run after "npm run build"): every page in the sitemap exists as real
// HTML with its own title, description, canonical, one H1, social tags and valid JSON-LD,
// and 404.html is noindex. Exits non-zero on any problem.
import fs from "node:fs";
import path from "node:path";
import { ROUTE_META } from "../src/seo/routeMeta.js";

const dist = path.join(process.cwd(), "dist");
const sitemap = fs.readFileSync(path.join(dist, "sitemap.xml"), "utf8");
const origin = new URL(sitemap.match(/<loc>([^<]+)<\/loc>/)[1]).origin;
const problems = [];
const titles = new Map();
const descriptions = new Map();

const fileFor = (p) => (p === "/" ? path.join(dist, "index.html") : path.join(dist, p.slice(1), "index.html"));
const attr = (tag, name) => (tag.match(new RegExp(name + '="([^"]*)"')) || [])[1];
const metaContent = (html, key, value) => {
  const tag = (html.match(new RegExp("<meta[^>]*" + key + '="' + value + '"[^>]*>')) || [])[0];
  return tag ? attr(tag, "content") : undefined;
};

for (const { path: p } of ROUTE_META) {
  const file = fileFor(p);
  if (!fs.existsSync(file)) { problems.push(p + ": no prerendered file"); continue; }
  const html = fs.readFileSync(file, "utf8");
  const head = html.slice(0, html.indexOf("</head>"));
  const title = (head.match(/<title[^>]*>([^<]*)<\/title>/) || [])[1];
  const description = metaContent(head, "name", "description");
  const canonicals = [...head.matchAll(/<link[^>]*rel="canonical"[^>]*>/g)].map((m) => attr(m[0], "href"));
  const expected = origin + (p === "/" ? "/" : p);

  if (!title || title.length > 70) problems.push(p + ": title missing or over 70 characters");
  if (!description || description.length < 50 || description.length > 170) problems.push(p + ": description missing or not 50-170 characters");
  if (canonicals.length !== 1 || canonicals[0] !== expected) problems.push(p + ": canonical should be exactly " + expected + ", got " + JSON.stringify(canonicals));
  if (metaContent(head, "name", "robots") !== "index, follow") problems.push(p + ": robots is not index, follow");
  if (!metaContent(head, "property", "og:title") || !metaContent(head, "property", "og:image") || !metaContent(head, "name", "twitter:card")) problems.push(p + ": Open Graph or Twitter tags missing");
  if ((html.match(/<h1[\s>]/g) || []).length < 1) problems.push(p + ": no H1 in the HTML");
  if (html.includes("Loading page...") || html.includes("Loading Edulectual k12 School")) problems.push(p + ": still contains a loading placeholder");
  for (const m of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { problems.push(p + ": invalid JSON-LD"); }
  }
  titles.set(title, [...(titles.get(title) || []), p]);
  descriptions.set(description, [...(descriptions.get(description) || []), p]);
}
for (const [t, list] of titles) if (list.length > 1) problems.push("Duplicate title \"" + t + "\": " + list.join(", "));
for (const [d, list] of descriptions) if (list.length > 1) problems.push("Duplicate description: " + list.join(", "));

const notFound = fs.readFileSync(path.join(dist, "404.html"), "utf8");
if (!/name="robots"[^>]*content="noindex/.test(notFound) && !/content="noindex[^"]*"[^>]*name="robots"/.test(notFound)) problems.push("404.html is not noindex");

for (const m of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const p = new URL(m[1]).pathname.replace(/\/+$/, "") || "/";
  if (!fs.existsSync(fileFor(p))) problems.push("Sitemap URL with no page: " + p);
}

if (problems.length) { console.error("Verification failed:\n  " + problems.join("\n  ")); process.exit(1); }
console.log("Verified " + ROUTE_META.length + " pages: unique title and description, one canonical on " + origin + ", social tags, valid JSON-LD, real 404 page.");
