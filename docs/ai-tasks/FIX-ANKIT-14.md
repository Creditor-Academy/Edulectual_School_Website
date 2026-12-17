# FIX-ANKIT-14: Fix Ankit's blockers on PR 14
Owner: cloud agent   Sprint: S4   Branch: cursor/fix-ankit-review-blockers-30ab
## Goal
Clear the four blocking review points on PR 14 so development can merge to main later. This branch merges into development. Nothing is merged or deployed from here.
## Acceptance criteria
- [ ] `npm run build` passes, including the Primary.jsx apostrophes
- [ ] Canonical, og:url, robots and sitemap use https://www.edulectual.com
- [ ] Every sitemap URL is a real route
- [ ] The contact form does not drop a submission without a success or error state
## Files touched (only these are relevant)
- athenaschool/src/pages/Academics Indian Pathway/Primary.jsx – escape the two apostrophes that break the build
- athenaschool/src/site.js – one production origin and the legacy redirects
- athenaschool/src/components/SEO.jsx – canonical and social URLs
- athenaschool/src/App.jsx – homepage canonical fallback and legacy redirects
- athenaschool/index.html – default canonical and og:url
- athenaschool/public/robots.txt – sitemap URL
- athenaschool/public/sitemap.xml – origin and removal of seven dead URLs
- athenaschool/scripts/check-sitemap.mjs – fail the build if sitemap URLs drift
- athenaschool/package.json – run the sitemap check before vite build
- athenaschool/vercel.json, render.yaml, _redirects, public/_redirects – 301s for the seven old paths
- athenaschool/src/lib/submitEnquiry.js – shared POST that trusts only an ok/success JSON flag
- athenaschool/src/components/Contact.jsx – send the contact form and show success or error
- athenaschool/src/components/EnquiryForm.jsx – same check, so a failed POST is not shown as received
- athenaschool/scripts/google-sheets-enquiry.gs – store contact fields; reject a placeholder spreadsheet id
- AGENTS.md, .github/copilot-instructions.md – documented production origin
## Decisions (do not revisit)
- Production origin is https://www.edulectual.com (repo owner).
- Trailing slash on the homepage only. Inner pages have none.
- The seven dead sitemap paths redirect to the closest existing page and are not listed.
- A form is saved only when the Apps Script JSON says ok:true or success:true.
- The one-working-day reply is shown only after that save. Call and email keep the existing reply line.
## Current state
Done: build passes (1826 modules). Sitemap check passes for 32 URLs. Browser check on the preview: legacy paths land on real pages, contact and enquiry forms show an error instead of a fake success, canonical and og:url on / and /contact and /about use https://www.edulectual.com.
Not done: a person with the Google account must redeploy the Apps Script before a row can be stored. The live URL still returns a placeholder spreadsheet id.
## Next step (one, concrete)
Open the PR into development and wait for Team Lead review. Do not merge.
## Open questions
- The live Apps Script URL returns success:false with message "Illegal spreadsheet id or key: YOUR_GOOGLE_SHEET_ID". Someone with the Google account must redeploy scripts/google-sheets-enquiry.gs bound to the real sheet (or set Script Property SPREADSHEET_ID) before a row can be stored.
