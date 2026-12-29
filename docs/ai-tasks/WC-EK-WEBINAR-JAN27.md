# WC-EK-WEBINAR-JAN27: Free parent webinar on the home page
Owner: Prerna (review)   Sprint: S6   Branch: feature/K12-JANUARY-WEBINAR
## Goal
Parents see the free webinar of Sunday 31 January 2027 on the home page, with their local start time.
## Acceptance criteria
- [ ] The section shows directly under the hero on desktop and mobile
- [ ] Date, title and start times match what Farah confirmed on 28 December 2026 (GCC, United States, Canada)
- [ ] Clicking the CTA button opens the registration modal with form validation and Google Sheets submission
- [ ] The section hides itself after the webinar ends
## Files touched (only these are relevant)
- athenaschool/src/data/januaryWebinar.js – dates, times, topics and optional scriptUrl override
- athenaschool/src/components/HomeWebinar.jsx – webinar section and modal trigger
- athenaschool/src/components/HomeWebinar.css – scoped alignment, modal sizing, and button hover overrides
- athenaschool/src/components/WebinarModal.jsx – registration modal and validation
- athenaschool/src/lib/submitEnquiry.js – shared form submission helper + `submitWebinar`
- athenaschool/scripts/google-sheets-webinar.gs – Google Apps Script endpoint for webinar registrations
- athenaschool/src/pages/Home.jsx – shows the section after the hero
## Decisions (do not revisit)
- The webinar is free. No price or payment link on this page.
- Start times are shown for the GCC, the United States and Canada only.
- The photo is one already used on this site.
## Current state
Last commit: 175683b "Merge pull request #22 from Creditor-Academy/feature/k12-online-school-script"
Done: updated HomeWebinar.css/HomeWebinar.jsx/WebinarModal.jsx (`eslint` + `npm run build` passed); updated `google-sheets-webinar.gs` using Athena LMS reference pattern (save row first, non-blocking `MailApp.sendEmail`, support URL-encoded + JSON POST, sales columns `Link sent`, `Paid`, `Sales Status`, `Assigned To`, `Notes`, `Confirmation Email`).
Not done: redeploy Apps Script as a New version and authorize email permission; live sheet + email test; commit/push/PR.
## Next step (one, concrete)
Deploy `athenaschool/scripts/google-sheets-webinar.gs` as a Google Apps Script Web App, set `VITE_GOOGLE_SHEETS_WEBINAR_URL` (or `JANUARY_WEBINAR.scriptUrl`), test the modal locally in a browser, then commit and push `feature/K12-JANUARY-WEBINAR`.
## Open questions
- Confirm the deployed Google Apps Script `/exec` URL for `VITE_GOOGLE_SHEETS_WEBINAR_URL` (or `JANUARY_WEBINAR.scriptUrl`).
