# Edulectual K12 Online School website: setup and delivery workflow

> Summarised from the product owner's project documents (Dec 2026). Public repo: only non-sensitive product information is included. If code and this doc disagree, ask the PM.

> Local setup commands: see README and `AGENTS.md`.

## SEO technical requirements

| Priority | Requirement |
|---|---|
| HIGH | Prerender all routes at build time so crawlers get real H1 and text, not a "Loading" shell |
| HIGH | Unknown URLs return a real 404 (nginx try_files + 404 page), not 200 |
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
