# ED-CLARITY-K12: Tap to call on the K12 site
Owner: Farah   Sprint: S6   Branch: feature/ed-clarity-k12-tap-to-call
## Goal
A parent on a phone can tap the India or USA number and call, instead of copying plain text.
## Acceptance criteria
- [ ] Both numbers in the footer open the dialler on a phone
- [ ] The same on the Learner Work and Resources pages
## Files touched (only these are relevant)
- athenaschool/src/components/Footer.jsx – phone links
- athenaschool/src/pages/BeingAthenaAI/LearnerWork.jsx – phone links
- athenaschool/src/pages/Howitworks/Resources.jsx – phone links
## Decisions (do not revisit)
- Visitor tracking, prerendering, page speed and the Learning Garage crash stay in PR #17; nothing from it is repeated here.
## Current state
Done: phone links in the three files.
Not done: build and browser check.
## Next step (one, concrete)
Team Lead reviews, then the PM merges.
## Open questions
- The Learning Garage page shows a different email and phone number from the rest of the site. Which are right?
