import React from "react";
import { Link } from "react-router-dom";
import BrandLogo from "./BrandLogo";

const Footer = () => {
  const programmes = [
    { label: "Early Years", path: "/early-years" },
    { label: "British Primary", path: "/british-primary" },
    { label: "Indian Primary", path: "/primary" },
    { label: "Middle School", path: "/middle" },
    { label: "IGCSE", path: "/british-upper-secondary" },
    { label: "A Levels", path: "/british-advanced-levels" },
    { label: "NIOS Senior School", path: "/senior-school" },
  ];

  const admissions = [
    { label: "Fees 2027–28", path: "/fees" },
    { label: "How to Apply", path: "/apply-now" },
    { label: "Class Timings", path: "/batch-timings" },
    { label: "Refer a Family", path: "/refer-a-parent" },
    { label: "FAQs", path: "/faq" },
  ];

  const schoolLinks = [
    { label: "About Us", path: "/about" },
    { label: "Our Leaders", path: "/our-leaders" },
    { label: "Our Values", path: "/values-and-ethos" },
    { label: "How It Works", path: "/how-it-works" },
    { label: "Special Education", path: "/special-education" },
    { label: "Contact", path: "/contact" },
  ];

  const linkStyle =
    "text-sm text-slate-300 hover:text-white hover:translate-x-1 transition-all duration-300 inline-block";

  const headingStyle =
    "text-white text-lg font-bold mb-6 tracking-wide";

  const socialButton =
    "w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center hover:bg-blue-600 hover:-translate-y-1 transition-all duration-300";

  return (
    <>
      {/* ================= FOOTER ================= */}

      <footer className="home-footer text-white pt-16 pb-8">
        <div className="max-w-[1200px] mx-auto px-5 lg:px-10">

          {/* FOOTER CONTENT */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 pb-14">

            {/* BRAND */}
            <div className="lg:col-span-1">
              <BrandLogo variant="footer" className="mb-6" />

              <p className="home-footer-description text-slate-300 text-sm leading-7">
                Athena AI School is a fully online school for Nursery
                to Grade 12, teaching the Pearson Edexcel British pathway and
                the Indian curriculum with NIOS exams to families in India, the
                Gulf, the UK, North America and Australia.
              </p>
            </div>

            {/* PROGRAMMES */}
            <div>
              <h4 className={headingStyle}>Programmes</h4>

              <ul className="space-y-3">
                {programmes.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className={linkStyle}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* ADMISSIONS */}
            <div>
              <h4 className={headingStyle}>Admissions</h4>

              <ul className="space-y-3">
                {admissions.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className={linkStyle}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* SCHOOL */}
            <div>
              <h4 className={headingStyle}>School</h4>

              <ul className="space-y-3">
                {schoolLinks.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className={linkStyle}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* CONTACT */}
            <div>
              <h4 className={headingStyle}>Contact</h4>

              <ul className="space-y-4 text-sm text-slate-300">

                <li>
                  <span className="text-white font-semibold">India:</span>{" "}
                  +91 98117 73207
                </li>

                <li>
                  <span className="text-white font-semibold">USA:</span>{" "}
                  +1 (425) 400-9246
                </li>

                <li>
                  <span className="text-white font-semibold">Email:</span>{" "}
                  <a
                    href="mailto:farah@lmsathena.com"
                    className="text-blue-300 hover:text-white transition-colors"
                  >
                    farah@lmsathena.com
                  </a>
                </li>

                <li>
                  <span className="text-white font-semibold">WhatsApp:</span>{" "}
                  <a
                    href="https://wa.me/919811773207"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-300 hover:text-white transition-colors"
                  >
                    +91 98117 73207
                  </a>
                </li>

                <li className="leading-6">
                  <span className="text-white font-semibold">
                    India Office:
                  </span>{" "}
                  GF-20, Omaxe Square, Jasola District Centre, New Delhi – 110025
                </li>

                <li className="leading-6">
                  <span className="text-white font-semibold">USA Office:</span>{" "}
                  600 1st Ave, Seattle, WA 98104
                </li>
              </ul>

              {/* OFFICE DISCLAIMER */}
              <p className="home-footer-disclaimer text-xs text-slate-400 mt-5 leading-6">
                Athena AI School is a fully online school. Our offices handle
                administration only.
              </p>

              {/* SOCIAL LINKS */}
              <div className="mt-7">
                <h4 className="text-white font-bold text-lg mb-4">
                  Follow Us
                </h4>

                <div className="flex flex-wrap gap-3">

                  {/* YOUTUBE */}
                  <a
                    href="https://www.youtube.com/@edulectualk12"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={socialButton}
                    aria-label="Athena AI School on YouTube"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      aria-hidden="true"
                    >
                      <path
                        fill="currentColor"
                        d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15.1V8.9L15.5 12z"
                      />
                    </svg>
                  </a>

                  {/* LINKEDIN */}
                  <a
                    href="https://www.linkedin.com/company/edulectual-k12/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={socialButton}
                    aria-label="Athena AI School on LinkedIn"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      aria-hidden="true"
                    >
                      <path
                        fill="currentColor"
                        d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1-.02-5zM3 9.75h4v11.5H3zM9.5 9.75h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1v5.85h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75v5.29h-4z"
                      />
                    </svg>
                  </a>

                  {/* INSTAGRAM PLACEHOLDER */}
                  <span
                    className={`${socialButton} opacity-50 cursor-not-allowed`}
                    title="Instagram link coming soon [PLACEHOLDER: Instagram URL]"
                    aria-disabled="true"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      aria-hidden="true"
                    >
                      <rect
                        x="3"
                        y="3"
                        width="18"
                        height="18"
                        rx="5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <circle
                        cx="12"
                        cy="12"
                        r="4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <circle
                        cx="17.5"
                        cy="6.5"
                        r="1.2"
                        fill="currentColor"
                      />
                    </svg>
                  </span>

                  {/* X PLACEHOLDER */}
                  <span
                    className={`${socialButton} opacity-50 cursor-not-allowed`}
                    title="X link coming soon [PLACEHOLDER: X URL]"
                    aria-disabled="true"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      aria-hidden="true"
                    >
                      <path
                        fill="currentColor"
                        d="M17.8 3h3.3l-7.2 8.2L22.3 21h-6.6l-5.2-6.8L4.6 21H1.3l7.7-8.8L1 3h6.8l4.7 6.2zm-1.2 16h1.8L7.5 4.9H5.6z"
                      />
                    </svg>
                  </span>

                  {/* FACEBOOK PLACEHOLDER */}
                  <span
                    className={`${socialButton} opacity-50 cursor-not-allowed`}
                    title="Facebook link coming soon [PLACEHOLDER: Facebook URL]"
                    aria-disabled="true"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      aria-hidden="true"
                    >
                      <path
                        fill="currentColor"
                        d="M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.6V12h2.7v9.8H14V12h2.7l.4-3.5z"
                      />
                    </svg>
                  </span>

                </div>
              </div>
            </div>
          </div>

         {/* ================= FOOTER BOTTOM ================= */}

<div className="home-footer-bottom mt-8 border-t border-white/10 pt-8 text-xs sm:text-sm text-slate-300">

  {/* Copyright and Legal Links */}
  <div className="flex flex-wrap items-center gap-x-1.5 gap-y-2 leading-6">

    <span>
      © 2026 Edulectual K12 Online School. All rights reserved.
    </span>

    <span aria-hidden="true">·</span>

    <span className="footer-legal-item">
      <Link to="/privacy" className="home-footer-link">
        Privacy
      </Link>
      <span className="footer-placeholder">PLACEHOLDER: link</span>
    </span>

    <span className="footer-separator">·</span>

    <span className="footer-legal-item">
      <Link to="/terms" className="home-footer-link">
        Terms
      </Link>
      <span className="footer-placeholder">PLACEHOLDER: link</span>
    </span>

    <span className="footer-separator">·</span>

    <span className="footer-legal-item">
      <Link to="/refunds" className="home-footer-link">
        Refunds
      </Link>
      <span className="footer-placeholder">PLACEHOLDER: link</span>
    </span>

    <span className="footer-separator">·</span>

    <span className="footer-legal-item">
      <Link to="/safeguarding" className="home-footer-link">
        Safeguarding
      </Link>
      <span className="footer-placeholder">PLACEHOLDER: link</span>
    </span>

  </div>

  {/* Qualification Disclaimer */}
  <p className="footer-qualification-note mt-4 mb-0 leading-6">
    Pearson Edexcel and NIOS qualifications are awarded by those
    organisations.
    <span className="footer-placeholder ml-1">
      PLACEHOLDER: registered legal entity name
    </span>
  </p>

</div>
</div>
      </footer>

      {/* ================= MOBILE STICKY CTA ================= */}

      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 p-3 flex gap-3 lg:hidden">

        <Link
          to="/apply-now#apply"
          className="flex-1 text-center py-3 rounded-full border-0 bg-[#ffc928] text-[#172554] font-bold text-sm transition"
        >
          Apply 2027–28
        </Link>

        <Link
          to="/apply-now#free-trial"
          className="flex-1 text-center py-3 rounded-full bg-[#ffc928] text-[#172554] font-bold text-sm transition free-trial-cta free-trial-cta-blue trial-cta-no-hover"
        >
          Free 2-week trial
        </Link>
      </div>
    </>
  );
};

export default Footer;
