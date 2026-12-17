import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { currentSiteUrl } from "../config/siteUrl";
import { isCoursePath, normalizePath } from "../seo/coursePaths";

function jsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function JsonLd({ data }) {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLd(data) }}
    />
  );
}

function plainText(node) {
  return (node?.textContent || "").replace(/\s+/g, " ").trim();
}

/** Facts already published in the footer, home summary, and FAQ. */
export function OrganizationJsonLd() {
  const siteUrl = currentSiteUrl();
  const data = {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "School"],
    name: "Edulectual K12 Online School",
    url: `${siteUrl}/`,
    description:
      "Edulectual K12 Online School is an online school offering live, teacher-led education from Nursery to Grade 12.",
    email: "admin@lmsathena.com",
    telephone: ["+91 98117 73207", "+1 (425) 400-9246"],
    areaServed: [
      "India",
      "UAE",
      "Qatar",
      "Oman",
      "Kuwait",
      "Bahrain",
      "UK",
      "Australia",
      "US",
      "Canada",
    ],
    sameAs: [
      "https://www.youtube.com/@edulectualk12",
      "https://www.linkedin.com/company/edulectual-k12/",
    ],
    founder: [
      { "@type": "Person", name: "PaulMichael Rowland" },
      { "@type": "Person", name: "Javed Irshad" },
    ],
  };

  return <JsonLd data={data} />;
}

/** Course schema uses the heading and meta description already rendered on the page. */
export function CourseJsonLd() {
  const { pathname } = useLocation();
  const path = normalizePath(pathname);
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!isCoursePath(path)) return undefined;

    let cancelled = false;
    const started = performance.now();
    let frame = 0;

    const tick = () => {
      if (cancelled) return;
      const name = plainText(document.querySelector("main h1, section h1, #root h1"));
      const description = document
        .querySelector('meta[name="description"]')
        ?.getAttribute("content")
        ?.trim();
      const titled = document.querySelector('meta[name="description"][data-rh]');
      if (name && description && titled) {
        setData({
          "@context": "https://schema.org",
          "@type": "Course",
          name,
          description,
          url: `${currentSiteUrl()}${path === "/" ? "/" : path}`,
          provider: {
            "@type": "EducationalOrganization",
            name: "Edulectual K12 Online School",
            url: `${currentSiteUrl()}/`,
          },
        });
        return;
      }
      if (performance.now() - started < 4000) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [path]);

  return <JsonLd data={data} />;
}
