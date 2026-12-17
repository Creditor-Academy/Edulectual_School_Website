import { normalizeSiteUrl } from "./site";

export const SITE_URL = normalizeSiteUrl(import.meta.env.VITE_SITE_URL);
