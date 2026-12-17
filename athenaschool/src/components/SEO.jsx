import React from "react";
import { Helmet } from "react-helmet-async";
import { SITE_URL } from "../config/siteUrl";

const SEO = ({
  title = "Edulectual K12 Online School | Nursery to Grade 12",

  description = 
    "Explore Edulectual K12 Online School, offering live online education from Nursery to Grade 12 through British and Indian curriculum pathways.",

  path = "/",

  image = "/og-image.jpg",

  noindex = false,
  noCanonical = false,
}) => {

  // Generate a clean, absolute URL.
  const normalizedPath = path.startsWith("/")
    ? path
    : `/${path}`;

  const canonicalURL =
    `${SITE_URL}${normalizedPath === "/" ? "/" : normalizedPath}`;

  const imageURL = image.startsWith("http")
    ? image
    : `${SITE_URL}${image.startsWith("/") ? image : `/${image}`}`;

  const robotsContent = noindex
    ? "noindex, nofollow"
    : "index, follow";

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