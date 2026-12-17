/**
 * This repo is the K12 school site. www.edulectual.com is a different product
 * (the platform). A deploy of this same app onto another host sets VITE_SITE_URL.
 */
export const DEFAULT_SITE_URL = "https://k12onlineschool.edulectual.com";

/** Hosts this app may be published on. Runtime canonicals follow the host that served the page. */
export const KNOWN_SITE_HOSTS = [
  "k12onlineschool.edulectual.com",
  "www.edulectual.com",
  "edulectual.com",
];

/** Origin only, with no trailing slash. Invalid values fall back to the production site. */
export function normalizeSiteUrl(value) {
  const raw = value == null ? "" : String(value).trim();
  if (!raw) return DEFAULT_SITE_URL;

  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") return DEFAULT_SITE_URL;
    return url.origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}
