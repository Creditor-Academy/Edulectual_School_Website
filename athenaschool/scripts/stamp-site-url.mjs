import fs from "node:fs";
import path from "node:path";
import { loadEnv } from "vite";
import { applySiteUrl, resolveSiteUrl, SITE_URL_TOKEN } from "./site-url.mjs";

const root = process.cwd();
const dist = path.join(root, "dist");
const siteUrl = resolveSiteUrl(loadEnv("production", root, ""));
const textExtensions = new Set([
  ".html",
  ".xml",
  ".txt",
  ".js",
  ".css",
  ".svg",
  ".json",
  ".webmanifest",
]);
const oldDomains = [
  /athenaschool\.in/i,
  /edulectualk12school\.in/i,
];
const hostScopedExtensions = new Set([".html", ".xml", ".txt"]);

function walk(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(full));
    else files.push(full);
  }
  return files;
}

if (!fs.existsSync(dist)) {
  console.error("dist/ is missing. Run vite build first.");
  process.exit(1);
}

const problems = [];
let stamped = 0;

for (const file of walk(dist)) {
  if (!textExtensions.has(path.extname(file).toLowerCase())) continue;
  const original = fs.readFileSync(file, "utf8");
  const next = original.includes(SITE_URL_TOKEN) ? applySiteUrl(original, siteUrl) : original;
  if (next !== original) {
    fs.writeFileSync(file, next);
    stamped += 1;
  }

  const relative = path.relative(dist, file);
  if (next.includes(SITE_URL_TOKEN)) {
    problems.push(`${relative} still contains ${SITE_URL_TOKEN}`);
  }
  for (const pattern of oldDomains) {
    if (pattern.test(next)) problems.push(`${relative} contains an old site domain (${pattern})`);
  }
  if (
    hostScopedExtensions.has(path.extname(file).toLowerCase()) &&
    siteUrl !== "https://www.edulectual.com" &&
    next.includes("https://www.edulectual.com")
  ) {
    problems.push(`${relative} still points at https://www.edulectual.com`);
  }
}

const indexPath = path.join(dist, "index.html");
const indexHtml = fs.existsSync(indexPath) ? fs.readFileSync(indexPath, "utf8") : "";
if (!indexHtml.includes(`${siteUrl}/`)) {
  problems.push("dist/index.html is missing the production origin");
}
if (!indexHtml.includes("/assets/")) {
  problems.push("dist/index.html is not the built application");
}

if (problems.length > 0) {
  console.error("Site URL check failed:");
  for (const problem of problems) console.error(`- ${problem}`);
  process.exit(1);
}

console.log(`Site origin ${siteUrl} stamped into ${stamped} file(s). No old domains in dist/.`);
