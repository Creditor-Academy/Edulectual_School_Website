# K12-ONLINE-SCHOOL-SCRIPT: Verify Microsoft Clarity tracking
Owner: assigned engineer   Sprint: S4   Branch: feature/k12-online-school-script
## Goal
Ensure the Microsoft Clarity tracking script is correctly included on the Edulectual K12 Online School website so visits on the live site can be recorded by the configured Clarity project.
## Acceptance criteria
- [ ] The tracking snippet uses the official asynchronous Microsoft Clarity loader and the intended project ID.
- [ ] The production build includes the tracking snippet on all site routes.
- [ ] Live-site verification confirms the Clarity script loads and records a visit.
## Files touched (only these are relevant)
- athenaschool/public/index.html – site-wide tracking snippet
## Decisions (do not revisit)
- Do not run deploy scripts or deploy the site.
- Do not change unrelated existing working-tree edits.
## Current state
The HTML entry file already contains a Clarity loader snippet. The current working tree has existing modifications in that file and in `athenaschool/src/pages/Academics British Pathway/BritishPrimary.jsx`; those changes have not been reviewed or altered as part of this brief.
## Next step (one, concrete)
Review and approve this task brief and its scope before implementation.
## Open questions
- Live-site access or a published preview is needed to verify actual script loading and visit recording.
