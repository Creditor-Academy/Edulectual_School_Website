/** Production origin for Edulectual. No trailing slash. */
export const SITE_URL = "https://www.edulectual.com";

/**
 * Absolute page URL.
 * Homepage is https://www.edulectual.com/
 * Every other page has no trailing slash.
 */
export function pageUrl(path = "/") {
  if (!path || path === "/") return `${SITE_URL}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, "")}`;
}

/**
 * Old paths that have no page of their own.
 * Each one redirects to the closest page that does exist.
 * Keep these out of sitemap.xml.
 */
export const LEGACY_REDIRECTS = {
  "/admissions": "/apply-now",
  "/cambridge-international": "/cambridge-international-uk",
  "/edexcel-international": "/edexcel-uk",
  "/learning-approach": "/how-it-works",
  "/our-team": "/meet-our-academic-crew",
  "/student-life": "/learning-culture",
  "/testimonials": "/wall-of-love",
};
