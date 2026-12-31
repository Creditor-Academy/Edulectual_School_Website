# SEO-K12-TECHNICAL-SEO-FIXES: Rebase PR #17 on main and resolve review fixes
Owner: Prerna-Mishraa   Sprint: S4   Branch: seo/k12-technical-seo-fixes

## Goal
Resolve merge regressions introduced by merging `main` (#18, #19, #21) into `seo/k12-technical-seo-fixes` and address all PR #17 review items so the K12 prerendered build, tests, sitemap, headers, and metadata pass cleanly.

## Acceptance criteria
- [x] `npm run build` succeeds (prerendering all routes + `404.html` on `https://k12onlineschool.edulectual.com`).
- [x] `npm test` (`scripts/verify-dist.mjs`) passes with zero errors and no `www.edulectual.com` or `admin@lmsathena.com` in `dist/`.
- [x] `sitemap.xml` includes only canonical `ROUTE_META` URLs (no alias/legacy URLs) and `npm run build` leaves `git status` clean.
- [x] Duplicate `/igcse` and `/a-levels` routes removed from `src/App.jsx`.
- [x] `routeMeta.js` / `RouteSEO.jsx` is the single source of truth for titles/descriptions/canonicals (no overriding `<SEO>` on inner pages; `Home.jsx` keeps `FAQPage` JSON-LD only).
- [x] `deploy/nginx.conf` preserves all 5 security headers across every `location` block that sets `add_header`.
- [x] `src/components/NotFound.jsx` removes manual `document.head` DOM mutation.

## Files touched (only these are relevant)
- `athenaschool/src/components/SEO.jsx` – fix `baseURL` ReferenceError using `SITE_URL`
- `athenaschool/scripts/site-url.mjs` – restore `k12onlineschool.edulectual.com` default via `src/config/site.js`
- `athenaschool/public/robots.txt` – restore `%SITE_URL%` token instead of hardcoded `www.edulectual.com`
- `athenaschool/src/components/Contact.jsx` – use `admin@lmsathena.com` as the public contact email
- `athenaschool/src/components/AcademicCrew.jsx` – revert `hr@edulectual.com` to `admin@lmsathena.com`
- `athenaschool/src/components/EnquiryForm.jsx` – revert `hr@edulectual.com` to `admin@lmsathena.com`
- `athenaschool/src/components/Footer.jsx` – revert `hr@edulectual.com` to `admin@lmsathena.com`
- `athenaschool/src/lib/enquiryFields.js` – revert `hr@edulectual.com` to `admin@lmsathena.com`
- `athenaschool/src/lib/submitEnquiry.js` – revert `hr@edulectual.com` to `admin@lmsathena.com`
- `athenaschool/src/pages/About/OurLeaders.jsx` – revert `hr@edulectual.com` to `admin@lmsathena.com`
- `athenaschool/src/pages/BeingAthenaAI/LearnerWork.jsx` – revert `hr@edulectual.com` to `admin@lmsathena.com`
- `athenaschool/src/pages/BeingAthenaAI/MeetOurAcademicCrew.jsx` – revert `hr@edulectual.com` to `admin@lmsathena.com`
- `athenaschool/src/pages/Howitworks/Resources.jsx` – revert `hr@edulectual.com` to `admin@lmsathena.com`
- `athenaschool/src/seo/routeMeta.js` – revert organization JSON-LD email to `admin@lmsathena.com`
- `athenaschool/scripts/generate-sitemap.mjs` – exclude `ALIASES` and avoid dirtying `public/sitemap.xml` on unchanged builds
- `athenaschool/scripts/check-sitemap.mjs` – validate canonical sitemap routes without requiring alias URLs
- `athenaschool/public/sitemap.xml` – regenerate canonical-only sitemap
- `athenaschool/src/App.jsx` – remove duplicate `/igcse` and `/a-levels` routes
- `athenaschool/src/pages/About.jsx` – remove overriding `<SEO>`
- `athenaschool/src/pages/Contact.jsx` – remove overriding `<SEO>`
- `athenaschool/src/components/Programs.jsx` – remove overriding `<SEO>`
- `athenaschool/src/pages/Pathway.jsx` – remove overriding `<SEO>`
- `athenaschool/src/pages/Home.jsx` – replace `<SEO>` with `FAQPage` JSON-LD `<Helmet>` only
- `athenaschool/src/components/NotFound.jsx` – remove manual `document.head` manipulation
- `athenaschool/deploy/nginx.conf` – preserve shared security headers in all `location` blocks
- `docs/ai-tasks/SEO-K12-TECHNICAL-SEO-FIXES.md` – task brief and progress tracking

## Decisions (do not revisit)
- Default origin for this repo is `https://k12onlineschool.edulectual.com` (overridable via `VITE_SITE_URL`).
- Public contact email is `admin@lmsathena.com` (reverted per team confirmation).
- Never push directly to `main`/`development`, never self-merge, never open `.env*` files.

## Plan (5 steps)
1. Fix merge regressions (`SEO.jsx`, `scripts/site-url.mjs`, `public/robots.txt`, `src/components/Contact.jsx`).
2. Exclude `ALIASES` from `sitemap.xml` (`generate-sitemap.mjs`, `check-sitemap.mjs`, `public/sitemap.xml`) without dirtying git on build.
3. Remove duplicate routes in `src/App.jsx` and overriding `<SEO>` tags (`About.jsx`, `Contact.jsx`, `Programs.jsx`, `Pathway.jsx`, `Home.jsx`).
4. Clean up `src/components/NotFound.jsx` head mutation and preserve security headers in `deploy/nginx.conf`.
5. Run `npm run build`, `npm test`, and ESLint on modified files; update brief state.

## Current state
Last commit: `436a9c3` "Merge remote-tracking branch 'origin/main' into seo/k12-technical-seo-fixes"
Done:
- Created task brief (`docs/ai-tasks/SEO-K12-TECHNICAL-SEO-FIXES.md`).
- Step 1: Fixed `SEO.jsx` (`baseURL` ReferenceError), `scripts/site-url.mjs` (`k12onlineschool.edulectual.com` default), `public/robots.txt` (`%SITE_URL%`), and `Contact.jsx` (`hr@edulectual.com`).
- Step 2: Excluded `ALIASES` from `generate-sitemap.mjs` and `check-sitemap.mjs`, regenerated 64-URL `public/sitemap.xml`, and prevented dirtying `public/sitemap.xml` on rebuild.
- Step 3: Removed duplicate `/igcse` and `/a-levels` routes in `App.jsx`; removed overriding `<SEO>` from `About.jsx`, `Contact.jsx`, `Programs.jsx`, `Pathway.jsx`; updated `Home.jsx` to emit `FAQPage` JSON-LD only.
- Step 4: Removed manual `document.head` DOM mutation in `NotFound.jsx`; preserved all 5 security headers across all `location` blocks in `deploy/nginx.conf`.
- Step 5: Verified ESLint (`0` errors on all 12 edited JS/JSX files), `npm run build` (`0`, 98 routes + `404.html` prerendered, 64 canonical URLs in `dist/sitemap.xml`), `npm test` (`0`, 64 pages verified), and `LEGACY_HITS=0` (`admin@lmsathena` / `www.edulectual`) in `dist/`.
- Step 6: Reverted `hr@edulectual.com` back to `admin@lmsathena.com` across all 11 files (`AcademicCrew.jsx`, `Contact.jsx`, `EnquiryForm.jsx`, `Footer.jsx`, `enquiryFields.js`, `submitEnquiry.js`, `OurLeaders.jsx`, `LearnerWork.jsx`, `MeetOurAcademicCrew.jsx`, `Resources.jsx`, `routeMeta.js`); verified `git grep` (`0` `hr@edulectual` matches), ESLint (`0`), `npm run build` (`0`), and `npm test` (`0`).
Not done: Commit and push email revert to `seo/k12-technical-seo-fixes`, then raise PR #17 for Team Lead review.

## Next step (one, concrete)
Commit changes on `seo/k12-technical-seo-fixes`, push to origin, link this brief in PR #17, and request Team Lead review.

## Open questions
- Confirm PM sign-off on hosting config edits (`vercel.json`, `render.yaml`, `_redirects`) before merge.
