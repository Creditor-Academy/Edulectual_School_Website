import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { loadEnv } from "vite";
import puppeteer from "puppeteer-core";
import { isCoursePath, normalizePath } from "../src/seo/coursePaths.js";
import { resolveSiteUrl } from "./site-url.mjs";
import { readPublicRoutes } from "./routes.mjs";

const root = process.cwd();
const dist = path.join(root, "dist");
const siteUrl = resolveSiteUrl(loadEnv("production", root, ""));
const routes = readPublicRoutes(root);
const chromePath = process.env.CHROME_PATH || "/usr/bin/google-chrome";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

function resolveFile(urlPath) {
  const pathname = decodeURIComponent(urlPath.split("?")[0]);
  const rel = pathname.replace(/^\/+/, "");
  if (rel.includes("..")) return null;
  const candidates = rel
    ? [path.join(dist, rel), path.join(dist, rel, "index.html")]
    : [path.join(dist, "index.html")];
  for (const file of candidates) {
    if (file.startsWith(dist) && fs.existsSync(file) && fs.statSync(file).isFile()) return file;
  }
  return null;
}

function startServer(shellPath) {
  const server = http.createServer((req, res) => {
    const file = resolveFile(req.url || "/");
    const pathname = decodeURIComponent((req.url || "/").split("?")[0]);
    const hasExtension = path.extname(pathname) !== "";
    const target = file || (hasExtension ? null : shellPath);
    if (!target) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }
    res.writeHead(200, {
      "Content-Type": MIME[path.extname(target).toLowerCase()] || "application/octet-stream",
      "Cache-Control": "no-store",
    });
    fs.createReadStream(target).pipe(res);
  });

  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      resolve({ server, origin: `http://127.0.0.1:${port}` });
    });
  });
}

function outputPath(route) {
  if (route === "/") return path.join(dist, "index.html");
  return path.join(dist, route.replace(/^\/+/, ""), "index.html");
}

async function settle(page, route) {
  const needsFaq = normalizePath(route) === "/faq";
  await page.waitForFunction(
    (faq) => {
      const heading = document.querySelector("#root h1");
      if (!heading || !heading.textContent.trim()) return false;
      if ((document.body.innerText || "").includes("Loading page...")) return false;
      const scripts = [...document.querySelectorAll('script[type="application/ld+json"]')].map(
        (node) => node.textContent
      );
      if (!scripts.some((text) => text.includes("EducationalOrganization"))) return false;
      const noindex = document.querySelector('meta[name="robots"][content*="noindex"]');
      if (noindex) return /404/.test(document.title);
      const shellTitle = "Edulectual K12 School | Nursery to Grade 12";
      const headReady =
        document.querySelector('meta[name="description"][data-rh]') &&
        document.title &&
        document.title !== shellTitle &&
        !/loading/i.test(document.title);
      if (!headReady) return false;
      if (faq && !scripts.some((text) => text.includes("FAQPage"))) return false;
      return true;
    },
    { timeout: 30000 },
    needsFaq
  );
}

async function finalize(page, route) {
  await page.evaluate(
    (site, course) => {
      const plain = (node) => (node?.textContent || "").replace(/\s+/g, " ").trim();
      const clip = (value) => {
        const clean = value.replace(/\s+/g, " ").trim();
        if (clean.length <= 300) return clean;
        const cut = clean.slice(0, 300);
        const space = cut.lastIndexOf(" ");
        return (space > 180 ? cut.slice(0, space) : cut).trim();
      };
      const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
      const noindex = !!document.querySelector('meta[name="robots"][content*="noindex"]');
      const heading = plain(document.querySelector("main h1, section h1, #root h1"));
      const paragraph =
        [...document.querySelectorAll("main p, section p")].map(plain).find((text) => text.length >= 40) ||
        "";
      const genericTitles = new Set([
        "Edulectual K12 School | Nursery to Grade 12",
        "Edulectual K12 Online School | Nursery to Grade 12",
        "Athena AI Online School",
      ]);
      const genericDescriptions = new Set([
        "Edulectual k12 School is an online school offering live, teacher-led education from Nursery to Grade 12.",
        "Explore Edulectual K12 Online School, offering live online education from Nursery to Grade 12 through British and Indian curriculum pathways.",
      ]);
      const brand = "Edulectual K12 Online School";

      if (!noindex && pathname !== "/" && heading && genericTitles.has(document.title)) {
        document.title = heading.includes(brand) ? heading : `${heading} | ${brand}`;
      }

      const descriptionNode = document.querySelector('meta[name="description"]');
      if (
        !noindex &&
        pathname !== "/" &&
        descriptionNode &&
        genericDescriptions.has(descriptionNode.getAttribute("content") || "") &&
        (paragraph || heading)
      ) {
        descriptionNode.setAttribute("content", clip(paragraph || heading));
      }

      const description =
        document.querySelector('meta[name="description"]')?.getAttribute("content")?.trim() ||
        clip(paragraph || heading);
      const title = document.title.trim();
      const pageUrl = pathname === "/" ? `${site}/` : `${site}${pathname}`;

      const upsert = (attr, key, content) => {
        if (!content) return;
        const nodes = [...document.querySelectorAll(`meta[${attr}="${CSS.escape(key)}"]`)];
        if (!nodes.length) {
          const meta = document.createElement("meta");
          meta.setAttribute(attr, key);
          meta.setAttribute("content", content);
          document.head.appendChild(meta);
          return;
        }
        nodes[0].setAttribute("content", content);
        nodes.slice(1).forEach((node) => node.remove());
      };

      if (noindex) {
        document.querySelectorAll('link[rel="canonical"]').forEach((node) => node.remove());
        upsert("name", "robots", "noindex, nofollow");
      } else {
        const links = [...document.querySelectorAll('link[rel="canonical"]')];
        const canonical = links[0] || document.createElement("link");
        canonical.rel = "canonical";
        canonical.href = pageUrl;
        if (!links[0]) document.head.appendChild(canonical);
        links.slice(1).forEach((node) => node.remove());
        upsert("property", "og:url", pageUrl);
        upsert("name", "twitter:url", pageUrl);
        upsert("property", "og:title", title);
        upsert("property", "og:description", description);
        upsert("property", "og:type", "website");
        upsert("name", "twitter:card", "summary_large_image");
        upsert("name", "twitter:title", title);
        upsert("name", "twitter:description", description);
        upsert("name", "description", description);
      }

      if (course && !noindex && heading && description) {
        const payload = {
          "@context": "https://schema.org",
          "@type": "Course",
          name: heading,
          description,
          url: pageUrl,
          provider: {
            "@type": "EducationalOrganization",
            name: brand,
            url: `${site}/`,
          },
        };
        const json = JSON.stringify(payload).replace(/</g, "\\u003c");
        const scripts = [...document.querySelectorAll('script[type="application/ld+json"]')].filter(
          (node) => node.textContent.includes('"Course"')
        );
        const script = scripts[0] || document.createElement("script");
        script.type = "application/ld+json";
        script.textContent = json;
        if (!scripts[0]) document.head.appendChild(script);
        scripts.slice(1).forEach((node) => node.remove());
      }
    },
    siteUrl,
    isCoursePath(route)
  );
}

function assertHtml(html, route) {
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.replace(/\s+/g, " ").trim();
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  const canonical = html.match(/<link[^>]*rel="canonical"[^>]*>/i)?.[0] || "";
  const description = html.match(/<meta[^>]*name="description"[^>]*>/i)?.[0] || "";
  const problems = [];
  if (!title || /loading/i.test(title)) problems.push("missing unique title");
  if (!h1) problems.push("missing h1");
  if (!description) problems.push("missing meta description");
  if (route !== null) {
    const expected = route === "/" ? `${siteUrl}/` : `${siteUrl}${route}`;
    if (!canonical.includes(expected)) problems.push(`canonical is not ${expected}`);
    if (!html.includes('property="og:title"') || !html.includes('name="twitter:title"')) {
      problems.push("missing Open Graph or Twitter title");
    }
    if (!html.includes("EducationalOrganization")) problems.push("missing EducationalOrganization");
    if (isCoursePath(route) && !html.includes('"#type":"Course"') && !html.includes('"@type":"Course"') && !html.includes('"@type": "Course"')) {
      problems.push("missing Course");
    }
    if (normalizePath(route) === "/faq" && !html.includes("FAQPage")) problems.push("missing FAQPage");
  } else if (!/noindex/i.test(html)) {
    problems.push("404 page is indexable");
  }
  if (siteUrl.includes("k12onlineschool.edulectual.com") && html.includes("https://www.edulectual.com")) {
    problems.push("still points at www.edulectual.com");
  }
  if (/Loading Edulectual/i.test(html)) problems.push("still the loading shell");
  return { title, h1, canonical, problems };
}

async function renderRoute(browser, origin, route, { notFound = false } = {}) {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  try {
    await page.setCacheEnabled(false);
    await page.setRequestInterception(true);
    page.on("request", (request) => {
      const type = request.resourceType();
      if (type === "image" || type === "media" || type === "font") request.abort().catch(() => {});
      else request.continue().catch(() => {});
    });
    await page.goto(`${origin}${route}`, { waitUntil: "domcontentloaded", timeout: 45000 });
    try {
      await settle(page, route);
    } catch (error) {
      let state = "";
      try {
        state = await page.evaluate(() =>
          JSON.stringify({
            title: document.title,
            h1: (document.querySelector("#root h1")?.textContent || "").replace(/\s+/g, " ").trim().slice(0, 80),
            org: [...document.scripts].some((node) => node.textContent.includes("EducationalOrganization")),
            description: !!document.querySelector('meta[name="description"][data-rh]'),
          })
        );
      } catch {
        state = "";
      }
      throw new Error(`${route}: ${error.message} ${state}${errors.length ? ` (${errors[0]})` : ""}`);
    }
    await finalize(page, route);
    let html = await page.content();
    html = html.split(origin).join("");
    const checked = assertHtml(html, notFound ? null : route);
    if (checked.problems.length) {
      throw new Error(`${route}: ${checked.problems.join("; ")}${errors.length ? ` (${errors[0]})` : ""}`);
    }
    if (notFound) {
      fs.writeFileSync(path.join(dist, "404.html"), html);
      return { route, title: checked.title, h1: checked.h1 };
    }
    const file = outputPath(route);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html);
    return { route, title: checked.title, h1: checked.h1 };
  } finally {
    await page.close();
  }
}

function checkStaticSeo() {
  const problems = [];
  const sitemap = fs.readFileSync(path.join(dist, "sitemap.xml"), "utf8");
  const robots = fs.readFileSync(path.join(dist, "robots.txt"), "utf8");
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  if (locs.length !== routes.length) problems.push(`sitemap has ${locs.length} URLs, expected ${routes.length}`);
  if (locs.some((loc) => !loc.startsWith(siteUrl))) problems.push("sitemap URL is not on the configured host");
  if (!robots.includes(`${siteUrl}/sitemap.xml`)) problems.push("robots.txt does not point at the configured sitemap");
  if (sitemap.includes("%SITE_URL%") || robots.includes("%SITE_URL%")) problems.push("site URL token was not stamped");
  if (siteUrl.includes("k12onlineschool.edulectual.com")) {
    if (sitemap.includes("www.edulectual.com") || robots.includes("www.edulectual.com")) {
      problems.push("sitemap or robots still points at www.edulectual.com");
    }
  }
  if (problems.length) {
    for (const problem of problems) console.error(`- ${problem}`);
    process.exit(1);
  }
  console.log(`Sitemap ${locs.length} URLs and robots.txt use ${siteUrl}.`);
}

async function main() {
  if (!fs.existsSync(path.join(dist, "index.html"))) {
    console.error("dist/index.html is missing. Run vite build first.");
    process.exit(1);
  }
  checkStaticSeo();

  const shellPath = path.join(dist, "shell.html");
  fs.copyFileSync(path.join(dist, "index.html"), shellPath);
  const { server, origin } = await startServer(shellPath);
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"],
  });

  const rendered = [];
  const failures = [];
  try {
    let cursor = 0;
    const workers = Array.from({ length: 2 }, async () => {
      while (cursor < routes.length && failures.length < 3) {
        const route = routes[cursor];
        cursor += 1;
        try {
          rendered.push(await renderRoute(browser, origin, route));
          process.stdout.write(`\rPrerendered ${rendered.length}/${routes.length}`);
        } catch (error) {
          failures.push(error.message);
          process.stdout.write(`\n${error.message}\n`);
        }
      }
    });
    await Promise.all(workers);
    process.stdout.write("\n");

    const missingPage = await renderRoute(browser, origin, "/this-page-does-not-exist", { notFound: true });
    const missingHtml = fs.readFileSync(path.join(dist, "404.html"), "utf8");
    if (!/<h1[^>]*>\s*404\s*<\/h1>/i.test(missingHtml)) {
      throw new Error("404 page is missing the 404 heading");
    }
    console.log(`404 page title: ${missingPage.title}`);
    if (failures.length) {
      console.error(`\n${failures.length} route(s) failed to prerender.`);
      process.exitCode = 1;
      return;
    }
  } finally {
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
    fs.rmSync(shellPath, { force: true });
  }

  const samples = [
    "/",
    "/fees",
    "/faq",
    "/edexcel-international-gcse",
    "/cambridge-igcse",
    "/senior-school",
    "/affiliations-accreditation",
    "/wall-of-love",
  ];
  console.log("\nSample prerendered pages:");
  for (const route of samples) {
    const file = outputPath(route);
    const html = fs.readFileSync(file, "utf8");
    const checked = assertHtml(html, route);
    console.log(`- ${route}`);
    console.log(`  title: ${checked.title}`);
    console.log(`  h1: ${checked.h1}`);
    const canonical = checked.canonical.match(/href="([^"]+)"/)?.[1];
    console.log(`  canonical: ${canonical}`);
  }
  console.log(`\nPrerendered ${rendered.length} public routes to ${dist}.`);
}

main().catch((error) => {
  console.error("\nPrerender failed:");
  console.error(error);
  process.exit(1);
});
