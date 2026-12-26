import React from "react";
import { prerender } from "react-dom/static";
import { StaticRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import App from "./App";

/** Renders one route to HTML (used by scripts/prerender.mjs at build time). */
export async function render(url) {
  const helmetContext = {};
  const { prelude } = await prerender(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </HelmetProvider>,
    // Keep every Suspense boundary inline in the HTML instead of streaming it
    // into a hidden segment that needs JavaScript to reveal.
    { progressiveChunkSize: Number.MAX_SAFE_INTEGER }
  );
  const html = await new Response(prelude).text();
  const { helmet } = helmetContext;
  const head = helmet
    ? [
        helmet.title.toString(),
        helmet.priority.toString(),
        helmet.meta.toString(),
        helmet.link.toString(),
        helmet.script.toString(),
      ]
        .filter(Boolean)
        .join("\n    ")
    : "";
  return { html, head };
}
