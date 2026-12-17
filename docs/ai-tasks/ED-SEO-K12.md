# ED-SEO-K12: K12 host SEO, prerender, and nginx
Owner: cloud agent   Sprint: S4   Branch: cursor/k12-seo-prerender-9ec7
## Goal
Make the K12 school site self-reference https://k12onlineschool.edulectual.com, prerender every public route, and give the nginx host a 404, gzip, and brotli config. Do not change www.edulectual.com, which is a different site.
## Acceptance criteria
- [ ] Canonicals, sitemap, and robots.txt use the configured site origin, defaulting to the K12 host
- [ ] Every public route is prerendered with a title, description, H1, canonical, and social tags
- [ ] Unknown URLs have a 404 page and nginx returns 404
- [ ] JSON-LD: EducationalOrganization sitewide, Course on programme pages, FAQPage on /faq
- [ ] VITE_GTM_ID renders nothing when unset
- [ ] Public contact email is hr@edulectual.com
## Files touched (only these are relevant)
- athenaschool/src/config/site.js, siteUrl.js – configurable origin
- athenaschool/src/components/SEO.jsx, RouteHead.jsx, StructuredData.jsx – head tags and JSON-LD
- athenaschool/src/seo/coursePaths.js – programme paths
- athenaschool/src/App.jsx, pages/Howitworks/FAQ.jsx – wire schema
- athenaschool/scripts/* – sitemap, stamp, prerender
- athenaschool/index.html, vite.config.js, package.json – GTM placeholder and build
- athenaschool/nginx.conf, vercel.json, render.yaml, _redirects – hosting
- athenaschool/public/sitemap.xml, public/_redirects
- docs/product/setup.md – env var names
## Decisions (do not revisit)
- Default origin is the K12 host. VITE_SITE_URL overrides it for another deploy of this same app.
- Runtime canonicals follow a known host. Prerender and the sitemap use the build-time origin.
- www.edulectual.com is not this codebase.
## Current state
Done: build prerenders 94 routes. Canonicals, sitemap, and robots.txt use https://k12onlineschool.edulectual.com unless VITE_SITE_URL is set. nginx.conf is the live-host config.
Not done: deploy, GTM ID, and Search Console submission (team).
## Next step (one, concrete)
Team Lead review. Do not merge from this branch until the nginx config is deployed with the existing certificate paths.
## Open questions
- Team supplies VITE_GTM_ID and VITE_GSC_VERIFICATION when those accounts are ready.
