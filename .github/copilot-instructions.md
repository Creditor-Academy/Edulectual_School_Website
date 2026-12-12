# Edulectual school website – Copilot instructions

## Product context
**Edulectual school website.** Public school website (academics pages, enquiry form) in athenaschool/.

Users: Prospective parents and students of the Edulectual schools.

Key features: School information and academics pages; Enquiry form; SEO: robots.txt, sitemap, titles and meta.

Connects to: Standalone site; related to the Edulectual K12 product.

Current focus: Remaining UI changes from review; Content fixes, mobile speed (Lighthouse 90+); Enquiry form review fixes; robots.txt and XML sitemap; on-page SEO.

Do not: Public repo: no internal URLs, emails, keys or student data. Do not run deploy scripts.

Full context: `docs/product/overview.md`. Vision, features and setup: `docs/product/` (vision.md, features.md, setup.md; pending).


Same stack and rules as AGENTS.md at the repo root (keep them the same in substance).

Stack: React 19 + Vite (rolldown-vite 7), Tailwind CSS 4, ESLint. The app lives in `athenaschool/`.

Layout:
- `athenaschool/src`, `athenaschool/public`, `athenaschool/scripts`; deploy config (`vercel.json`, `render.yaml`, `deploy.sh`, `deploy.ps1`)

Commands:
- cd athenaschool, then `npm ci`
- Dev: `npm run dev`
- Lint: `npm run lint`
- Build: `npm run build`
- No test runner configured

Repo notes:
- PUBLIC repository: no internal details, keys or customer data in code or prompts.
- Never run `deploy.sh` / `deploy.ps1`.

<!-- product-docs:start -->
## Product documents (what we are building)

Edulectual K12 Online School public website (k12onlineschool.edulectual.com): online school for Nursery to Grade 12 with British (Pearson Edexcel) and Indian (NIOS) pathways. Copy, page list and SEO rules come from the website content docs.

Read these before any task, and build only what they and the sprint task describe:
- `docs/product/vision.md`: why this product exists and where it fits
- `docs/product/features.md`: feature status, scope and what is missing
- `docs/product/setup.md`: local setup (install, env var names, run, test) and the coding → QA → PR → merge workflow
- `docs/product/overview.md`: repo map, Sprint 4 tasks and owners, do-nots

If a request conflicts with these docs or the sprint, stop and ask the Team Lead or PM.
<!-- product-docs:end -->

## Working rules (AI Coding Tools Trial, Sprint 4)
1. Read `docs/ai-tasks/<TASK-CODE>.md` (the one matching the branch name) before editing. If it is missing, create it from `docs/ai-tasks/TEMPLATE.md` and stop for review.
2. Plan in at most 5 steps; implement one step at a time; change only the files listed in the brief; keep diffs small.
3. After each step run the related tests/lint, then update "Current state" and "Next step" in the brief.
4. Never open, edit, print or ask for `.env*` files, API keys, tokens, passwords, OTPs or database URLs. Config comes from environment variables only.
5. Never put customer or learner data in a prompt; use fake sample data.
6. Never push to `main`/`develop`, merge, deploy, or run seed, migration, backfill or payment/charge scripts against shared environments.
7. When I say "checkpoint", stop and update the brief only.
8. When done, list what changed and suggest a commit message: `<TASK-CODE>: <summary>`.
PRs: Team Lead reviews first, then the PM reviews and merges. Link the brief in the PR description.
