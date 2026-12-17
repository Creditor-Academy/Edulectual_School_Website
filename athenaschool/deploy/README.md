# Deploying the prerendered build

`npm run build` now produces a folder where every route is real HTML:

- `dist/index.html`, `dist/fees/index.html`, `dist/about/index.html` ... one file per route in `src/App.jsx`, each with its own title, description, canonical, robots, Open Graph, Twitter tags and JSON-LD already in the HTML.
- `dist/404.html` for unknown addresses.
- `dist/sitemap.xml` and `dist/robots.txt` (origin stamped from `VITE_SITE_URL`, default `https://www.edulectual.com`).

The browser then hydrates the page, so the site behaves as before.

## Steps for the web team
1. Build with the same environment as before (`npm ci && npm run build`). Set `VITE_SITE_URL` only if the public origin should differ from the default.
2. Publish `dist/` as the web root.
3. Install `deploy/nginx.conf` (adjust host, certificate paths and root), run `nginx -t`, reload. Without it, unknown addresses keep returning the homepage with a 200 status, and HTML/JS/CSS stay uncompressed.
4. Re-submit `/sitemap.xml` in Google Search Console and Bing Webmaster Tools for the live origin.

## Canonical origin
The repo deliberately uses one public origin, `https://www.edulectual.com` (commit "use www.edulectual.com as the only public site origin"). Canonical, Open Graph and sitemap URLs follow `VITE_SITE_URL`. If this site stays on its own host for now, set `VITE_SITE_URL` to that host at build time so canonicals point at pages that exist there.

## Optional tracking
Set `VITE_GTM_ID` and/or `VITE_CLARITY_ID` at build time (see `.env.example`). Nothing loads when they are unset.
