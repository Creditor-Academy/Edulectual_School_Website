import { KNOWN_SITE_HOSTS, normalizeSiteUrl } from "./site";

/** Build-time origin. Sitemap, robots.txt, and prerender use this value. */
export const SITE_URL = normalizeSiteUrl(import.meta.env.VITE_SITE_URL);

/**
 * Origin for canonical and social URLs.
 * On a known production host, use that host so one build self-references
 * wherever it is served. Local builds (including prerender) keep SITE_URL.
 */
export function currentSiteUrl() {
  if (typeof window !== "undefined") {
    const host = window.location.hostname.toLowerCase();
    if (KNOWN_SITE_HOSTS.includes(host)) return window.location.origin;
  }
  return SITE_URL;
}
