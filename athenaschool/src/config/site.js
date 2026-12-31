export const DEFAULT_SITE_URL = "https://k12onlineschool.edulectual.com";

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
