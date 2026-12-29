// Free parents' webinar, Sunday 31 January 2027.
// Shown on the home page by src/components/HomeWebinar.jsx.

export const JANUARY_WEBINAR = {
  // Optional Google Apps Script /exec endpoint override if not set via
  // VITE_GOOGLE_SHEETS_WEBINAR_URL at build time.
  scriptUrl: "",

  title: "Is AI doing your child's homework?",
  titleRest: "What every parent should know in 2027",
  dateLabel: "Sunday 31 January 2027",

  // One hour from 6:30 PM Dubai time (14:30 UTC). The section hides itself after this.
  endsAt: "2027-01-31T15:30:00Z",

  topics: [
    { heading: "What to allow", text: "Where AI can help your child understand a topic." },
    { heading: "What to stop", text: "When AI is doing the work in place of your child." },
    { heading: "What to teach at home", text: "Simple habits for using AI honestly." },
  ],

  // Same moment everywhere, shown in each city's own time.
  times: [
    { cities: "Dubai, Muscat", time: "6:30 PM" },
    { cities: "Riyadh, Kuwait, Doha, Manama", time: "5:30 PM" },
    { cities: "New York, Toronto", time: "9:30 AM" },
    { cities: "Los Angeles", time: "6:30 AM" },
    // British Columbia no longer changes its clocks, so Vancouver is an hour ahead.
    { cities: "Vancouver", time: "7:30 AM" },
  ],
};

export function isWebinarOver(now = Date.now()) {
  return now >= Date.parse(JANUARY_WEBINAR.endsAt);
}
