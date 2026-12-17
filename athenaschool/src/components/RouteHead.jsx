import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import SEO from "./SEO";

const BRAND = "Edulectual K12 Online School";

function plainText(node) {
  return (node?.textContent || "").replace(/\s+/g, " ").trim();
}

function clip(value) {
  const clean = value.replace(/\s+/g, " ").trim();
  if (clean.length <= 300) return clean;
  const cut = clean.slice(0, 300);
  const space = cut.lastIndexOf(" ");
  return (space > 180 ? cut.slice(0, space) : cut).trim();
}

function pageHeading() {
  return plainText(document.querySelector("main h1, section h1, #root h1"));
}

function pageParagraph() {
  const nodes = document.querySelectorAll("main p, section p");
  for (const node of nodes) {
    const text = plainText(node);
    if (text.length >= 40) return text;
  }
  return "";
}

/**
 * Fills title, description, canonical, and social tags on pages that do not
 * already set them. The title and description are the page's own heading and
 * paragraph.
 */
export default function RouteHead() {
  const { pathname } = useLocation();
  const [meta, setMeta] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const frame = requestAnimationFrame(() => {
      if (cancelled) return;
      const noindex = document.querySelector('meta[name="robots"][content*="noindex"]');
      // Pages that render <SEO> set this during layout, before Helmet flushes.
      if (noindex || document.documentElement.dataset.pageSeo === "1") {
        setMeta(null);
        return;
      }

      const heading = pageHeading();
      if (!heading) {
        setMeta(null);
        return;
      }

      const paragraph = pageParagraph();
      setMeta({
        title: heading.includes(BRAND) ? heading : `${heading} | ${BRAND}`,
        description: clip(paragraph || heading),
      });
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  if (!meta) return null;

  return <SEO title={meta.title} description={meta.description} path={pathname} />;
}
