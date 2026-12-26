/**
 * Optional analytics. Nothing loads unless an ID is set at build time:
 *   VITE_GTM_ID       Google Tag Manager container, e.g. GTM-XXXXXXX
 *   VITE_CLARITY_ID   Microsoft Clarity project ID
 * Scripts load after the page's load event so they never delay first paint.
 */
const GTM_ID = (import.meta.env.VITE_GTM_ID || "").trim();
const CLARITY_ID = (import.meta.env.VITE_CLARITY_ID || "").trim();

function addScript(src) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

function start() {
  if (/^GTM-[A-Z0-9]+$/.test(GTM_ID)) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    addScript("https://www.googletagmanager.com/gtm.js?id=" + GTM_ID);
  }

  if (/^[a-z0-9]+$/i.test(CLARITY_ID)) {
    window.clarity =
      window.clarity ||
      function () {
        (window.clarity.q = window.clarity.q || []).push(arguments);
      };
    addScript("https://www.clarity.ms/tag/" + CLARITY_ID);
  }
}

export function loadTracking() {
  if (typeof window === "undefined" || (!GTM_ID && !CLARITY_ID)) return;
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, { once: true });
}
