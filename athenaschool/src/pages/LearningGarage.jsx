import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import LearningGarageHero from "../components/LearningGarage/LearningGarageHero";
import LearningGaragePrograms from "../components/LearningGarage/LearningGaragePrograms";
import LearningGarageBenefits from "../components/LearningGarage/LearningGarageBenefits";
import LearningGarageWho from "../components/LearningGarage/LearningGarageWho";
import LearningGarageHow from "../components/LearningGarage/LearningGarageHow";
import LearningGarageGallery from "../components/LearningGarage/LearningGarageGallery";
import LearningGarageLocations from "../components/LearningGarage/LearningGarageLocations";
import LearningGaragePricing from "../components/LearningGarage/LearningGaragePricing";
import LearningGarageTestimonials from "../components/LearningGarage/LearningGarageTestimonials";
import LearningGarageFAQ from "../components/LearningGarage/LearningGarageFAQ";
import LearningGarageCTA from "../components/LearningGarage/LearningGarageCTA";
import AdmissionsCTA from "../components/AdmissionsCTA";

/* =========================================================
   LEARNING GARAGE DATA
========================================================= */

const exploreLinks = [
  {
    label: "Computational thinking",
    href: "/computational-thinking",
  },
  {
    label: "Athena AI School and skills",
    href: "/about",
  },
  {
    label: "Features of our online school",
    href: "/features",
  },
  {
    label: "Contact us",
    href: "/contact",
  },
];



/* =========================================================
   EXPLORE MORE SECTION
========================================================= */

const LearningGarageExploreSection = () => {
  return (
    <section className="bg-[#f5f8fc] px-5 py-16 lg:px-10">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="mb-3 inline-block text-xs font-extrabold uppercase tracking-[0.15em] text-blue-600">
              Keep exploring
            </span>

            <h2 className="text-3xl font-extrabold text-slate-900 lg:text-4xl">
              Explore more
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            {exploreLinks.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="inline-flex items-center gap-2 rounded-full border border-white bg-white px-5 py-3 text-sm font-bold text-[#14215B] shadow-sm transition hover:-translate-y-1 hover:bg-[#14215B] hover:text-white"
              >
                {item.label}
                <ArrowRight size={15} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const LearningGarage = () => {
  return (
    <div className="min-h-screen overflow-hidden bg-white font-['Nunito'] text-[#26324B]">
      <main>
        {/* Hero */}
        <div id="home">
          <LearningGarageHero />
        </div>

        {/* Existing programmes component */}
        <div id="programs">
          <LearningGaragePrograms />
        </div>

        {/* Existing page sections */}
        <div id="benefits">
          <LearningGarageBenefits />
        </div>

        <div id="who">
          <LearningGarageWho />
        </div>

        <div id="how">
          <LearningGarageHow />
        </div>

        <div id="gallery">
          <LearningGarageGallery />
        </div>

        <div id="locations">
          <LearningGarageLocations />
        </div>

        <div id="pricing">
          <LearningGaragePricing />
        </div>

        <div id="testimonials">
          <LearningGarageTestimonials />
        </div>

        <div id="faq">
          <LearningGarageFAQ />
        </div>

        {/* Explore links from the HTML page */}
        <LearningGarageExploreSection />
        <AdmissionsCTA />

        <div id="contact">
          <LearningGarageCTA />
        </div>
      </main>

      {/* Mobile sticky admissions buttons */}
      <div className="fixed bottom-0 left-0 right-0 z-40 flex gap-2 border-t border-slate-200 bg-white/95 p-3 shadow-[0_-5px_20px_rgba(0,0,0,0.08)] backdrop-blur-md lg:hidden">
        <Link
          to="/apply-now#apply"
          className="flex-1 rounded-full border border-[#14215B] px-3 py-3 text-center text-sm font-extrabold text-[#14215B] apply-2027-28-cta apply-2027-28-cta-blue"
        >
          Apply 2027-28
        </Link>

        <Link
          to="/apply-now#free-trial"
          className="flex-1 rounded-full bg-[#1685C5] px-3 py-3 text-center text-sm font-extrabold text-white shadow-md free-trial-cta free-trial-cta-blue trial-cta-no-hover"
        >
          Free 2-week trial
        </Link>
      </div>

      {/* Bottom spacing for the mobile sticky CTA */}
      <div className="h-20 lg:hidden" />
    </div>
  );
};

export default LearningGarage;
