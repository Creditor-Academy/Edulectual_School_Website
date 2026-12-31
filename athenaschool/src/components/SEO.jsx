import React from "react";
import { Helmet } from "react-helmet-async";
import { SITE_URL } from "../config/siteUrl";
import { canonicalPath, SITE_NAME } from "../seo/routeMeta";

const SEO = ({
  title = "Edulectual K12 Online School | Nursery to Grade 12",

  description =
  "Explore Edulectual K12 Online School, offering live online education from Nursery to Grade 12 through British and Indian curriculum pathways.",

  path = "/",

  image = "/og-image.jpg",

  noindex = false,
  noCanonical = false,
  jsonLd = [],
}) => {

  // Normalize the production domain and clean path.
  const baseURL = SITE_URL.replace(/\/+$/, "");
  const normalizedPath = canonicalPath(
    path.startsWith("/") ? path : `/${path}`
  );

  // Generate canonical URL.
  const canonicalURL =
    normalizedPath === "/"
      ? `${baseURL}/`
      : `${baseURL}${normalizedPath}`;

  // Generate absolute OG image URL.
  const imageURL = image.startsWith("http")
    ? image
    : `${baseURL}/${image.replace(/^\/+/, "")}`;

  // Robots configuration.
  const robotsContent = noindex
    ? "noindex, nofollow"
    : "index, follow";

  return (
    <Helmet>
      {/* Basic SEO Metadata */}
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
      {!noCanonical && !noindex && (
        <link
          rel="canonical"
          href={canonicalURL}
        />
      )}

      {/* Open Graph Metadata */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="en" />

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

      {(Array.isArray(jsonLd) ? jsonLd : [jsonLd]).filter(Boolean).map((data, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(data)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEO;
