import React from "react";
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import SEO from "./SEO";
import { SITE_URL } from "../config/siteUrl";
import {
  SITE_NAME,
  HOME_BREADCRUMB_NAME,
  getRouteMeta,
  normalizePath,
  canonicalPath,
  organizationJsonLd,
  isCoursePath,
  courseJsonLd,
} from "../seo/routeMeta";

/**
 * Gives every route its own title, description, canonical, robots, Open Graph
 * and Twitter tags, plus JSON-LD. Pages that mount their own <SEO> (deeper in
 * the tree) override the title and description; the canonical still resolves
 * through canonicalPath(), so aliases and primary routes agree.
 */
const RouteSEO = () => {
  const { pathname } = useLocation();
  const path = normalizePath(pathname);
  const meta = getRouteMeta(path);

  if (!meta) {
    return (
      <Helmet>
        <title>404 Page Not Found | {SITE_NAME}</title>
        <meta
          name="description"
          content="The page you are looking for could not be found. Visit Edulectual K12 Online School to explore our online learning programmes."
        />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
    );
  }

  const canonical = canonicalPath(path);
  const pageMeta = getRouteMeta(canonical) || meta;
  const jsonLd = [organizationJsonLd(SITE_URL)];
  if (canonical !== "/") {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: HOME_BREADCRUMB_NAME, item: SITE_URL + "/" },
        {
          "@type": "ListItem",
          position: 2,
          name: getRouteMeta(canonical)?.name || meta.name,
          item: SITE_URL + canonical,
        },
      ],
    });
  }
  if (isCoursePath(canonical)) jsonLd.push(courseJsonLd(SITE_URL, pageMeta));

  return (
    <SEO
      title={meta.title}
      description={meta.description}
      path={canonical}
      jsonLd={jsonLd}
    />
  );
};

export default RouteSEO;
