# Edulectual K12 Online School website: setup and delivery workflow

> Summarised from the product owner's project documents (Dec 2026). Public repo: only non-sensitive product information is included. If code and this doc disagree, ask the PM.

## Local setup

> Derived from the repo's own files (README, package.json, lockfiles, env example, config, CI). Env vars are listed by NAME only: never commit values or paste them into prompts. "(verify)" = inferred, not confirmed by running it.

**Stack:** React 19 + Vite (rolldown-vite) + Tailwind 4; app in `athenaschool/`.

**Prerequisites:** Node.js + npm (not pinned; install and build verified on Node 24).

**Clone and install**
```bash
git clone https://github.com/Creditor-Academy/Edulectual_School_Website.git && cd Edulectual_School_Website/athenaschool
npm ci
```

**Environment variables (names only)**
- `VITE_SITE_URL`: public origin baked into canonicals, the sitemap, robots.txt, and prerendered pages. When unset, the build uses https://k12onlineschool.edulectual.com. Set this only when this same app is published on a different host.
- `VITE_GTM_ID`: Google Tag Manager container ID. When unset, no tracking snippet is rendered.
- `VITE_GSC_VERIFICATION`: Google Search Console verification token (the `content` value only, not the whole meta tag). When set, every page includes `<meta name="google-site-verification" content="...">`. When unset, that tag is not rendered.

**Services:** None; there is no backend in this repo.

**Migrations and seed data:** None.

**Run in dev:** `npm run dev` (Vite).

**Build, test, lint:** `npm run build` (verified), `npm run lint`, `npm run preview`. No tests.

**Default ports:** Vite default 5173 (verify).

**Depends on / used by:** None (static site).

**Common pitfalls**
- Run commands inside `athenaschool/`. The repo root has a stray `package-lock.json`, `req` and `json.json`.
- `athenaschool/.vite/deps` (a build cache) is committed: do not edit it.
- Hosting configs (`render.yaml`, `vercel.json`, `_redirects`, deploy scripts) exist; do not change them without the PM.


## SEO technical requirements

| Priority | Requirement |
|---|---|
| HIGH | Prerender all routes at build time so crawlers get real H1 and text, not a "Loading" shell |
| HIGH | Unknown URLs return a real 404 (nginx try_files + 404 page), not 200. The live host config is `athenaschool/nginx.conf`. |
| HIGH | robots.txt for this site, pointing to our sitemap |
| HIGH | /sitemap.xml exists, is XML, and every listed URL returns 200 |
| HIGH | Canonical tag per route; og:url points to this domain |
| HIGH | Unique title and meta description per route (react-helmet-async) |
| HIGH | JSON-LD structured data per page |
| MEDIUM | og:description, og:image and Twitter tags; correct brand name |
| MEDIUM | No base64 preload in <head>; no duplicate preconnects; real favicon (not vite.svg) |
| MEDIUM | Purge unused CSS; keep render-blocking CSS and JS small |
| LOW | Remove or redirect legacy routes; keep them out of the sitemap |
| LOW | <noscript> fallback content; alt text and dimensions on images |

## Delivery workflow: coding → QA → PR → merge

1. Every change starts from a sprint task ID; write a short brief at `docs/ai-tasks/<TASK-CODE>.md` (template in `docs/ai-tasks/TEMPLATE.md`).
2. Work on a branch; never push directly to the default branch.
3. QA: one PR per bug or task, with a screenshot or recording and a preview/retest link; the fix counts only after the retest passes.
4. PR: a reviewer who is not the author; build green. No self-merges.
5. Merge: Team Lead reviews, PM merges. AI tools never merge.

Never put secrets or `.env` contents in code, prompts, docs or PRs.
