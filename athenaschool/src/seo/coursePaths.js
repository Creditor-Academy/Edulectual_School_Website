/** Programme and qualification pages. Names and descriptions come from each page, not from this list. */
export const COURSE_PATHS = new Set([
  "/early-years",
  "/pre-primary",
  "/primary",
  "/british-primary",
  "/middle",
  "/british-lower-secondary",
  "/british-upper-secondary",
  "/igcse",
  "/cambridge-igcse",
  "/edexcel-international-gcse",
  "/british-advanced-levels",
  "/a-levels",
  "/cambridge-advanced-level",
  "/edexcel-international-advanced-level",
  "/senior-school",
  "/edexcel-uk",
  "/computational-thinking",
  "/languages",
  "/follow",
  "/floww",
  "/learning-garage",
  "/music-arts-partner",
  "/music-arts",
  "/special-education",
  "/academics/pre-primary",
  "/academics/primary",
  "/academics/middle",
  "/academics/senior-school",
  "/academics/music-arts-partner",
]);

export function normalizePath(pathname) {
  if (!pathname) return "/";
  const pathOnly = String(pathname).split("?")[0].split("#")[0];
  if (pathOnly.length > 1 && pathOnly.endsWith("/")) return pathOnly.slice(0, -1);
  return pathOnly || "/";
}

export function isCoursePath(pathname) {
  return COURSE_PATHS.has(normalizePath(pathname));
}
