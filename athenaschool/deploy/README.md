# Deploying the prerendered build

`npm run build` now produces a folder where every route is real HTML:

- `dist/index.html`, `dist/fees/index.html`, `dist/about/index.html` ... one file per route in `src/App.jsx`, each with its own title, description, canonical, robots, Open Graph, Twitter tags and JSON-LD already in the HTML.
- `dist/404.html` for unknown addresses.
- `dist/sitemap.xml` and `dist/robots.txt` (origin stamped from `VITE_SITE_URL`, default `https://k12onlineschool.edulectual.com`).

The browser then hydrates the page, so the site behaves as before.

## Steps for the web team
1. Build with the same environment as before (`npm ci && npm run build`). Set `VITE_SITE_URL` only if the public origin should differ from the default.
2. Publish `dist/` as the web root.
3. Install `deploy/nginx.conf` (adjust host, certificate paths and root), run `nginx -t`, reload. Without it, unknown addresses keep returning the homepage with a 200 status, and JS and CSS stay uncompressed.
4. Re-submit `/sitemap.xml` in Google Search Console and Bing Webmaster Tools for the live origin.

## Canonical origin
The default public origin is `https://k12onlineschool.edulectual.com`, the host this site is served on. Canonical, Open Graph, sitemap and robots URLs all use it. Set `VITE_SITE_URL` at build time only to override it (for example, if the school later moves to another host with redirects in place).

## Optional tracking
Set `VITE_GTM_ID` and/or `VITE_CLARITY_ID` at build time (see `.env.example`). Nothing loads when they are unset. Set `VITE_GSC_VERIFICATION` to the Search Console token to add the verification meta tag; it is omitted when unset.
