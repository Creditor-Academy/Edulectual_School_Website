import React, { useLayoutEffect } from "react";
import { Helmet } from "react-helmet-async";
import { currentSiteUrl } from "../config/siteUrl";

function activePath(path) {
  const fallback = path && path.startsWith("/") ? path : `/${path || ""}`;
  if (typeof window === "undefined") return fallback || "/";
  const live = window.location.pathname || fallback;
  if (live.length > 1 && live.endsWith("/")) return live.slice(0, -1);
  return live || "/";
}

const SEO = ({
  title = "Edulectual K12 Online School | Nursery to Grade 12",

  description = 
    "Explore Edulectual K12 Online School, offering live online education from Nursery to Grade 12 through British and Indian curriculum pathways.",

  path = "/",

  image = "/assets/images/hero.jpg",

  noindex = false,
  noCanonical = false,
}) => {

  const siteUrl = currentSiteUrl();
  const normalizedPath = activePath(path);

  const canonicalURL =
    `${siteUrl}${normalizedPath === "/" ? "/" : normalizedPath}`;

  const imageURL = image.startsWith("http")
    ? image
    : `${siteUrl}${image.startsWith("/") ? image : `/${image}`}`;

  const robotsContent = noindex
    ? "noindex, nofollow"
    : "index, follow";

  useLayoutEffect(() => {
    document.documentElement.dataset.pageSeo = "1";
    return () => {
      delete document.documentElement.dataset.pageSeo;
    };
  });

  return (
    <Helmet>
      {/* Basic SEO */}
      <title>{title}</title>

      <meta
        name="description"
        content={description}
      />

      <meta
        name="robots"
        content={robotsContent}
      />

      {/* Canonical URL */}
     {!noCanonical && canonicalURL && (
  <link rel="canonical" href={canonicalURL} />
)}
      {/* Open Graph Metadata */}
      <meta
        property="og:type"
        content="website"
      />

      <meta
        property="og:url"
        content={canonicalURL}
      />

      <meta
        property="og:title"
        content={title}
      />

      <meta
        property="og:description"
        content={description}
      />

      <meta
        property="og:image"
        content={imageURL}
      />

      {/* Twitter Metadata */}
      <meta
        name="twitter:card"
        content="summary_large_image"
      />

      <meta
        name="twitter:url"
        content={canonicalURL}
      />

      <meta
        name="twitter:title"
        content={title}
      />

      <meta
        name="twitter:description"
        content={description}
      />

      <meta
        name="twitter:image"
        content={imageURL}
      />

    </Helmet>
  );
};

export default SEO;