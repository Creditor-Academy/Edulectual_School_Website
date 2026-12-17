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
    label: "Edulectual K12 Online School and skills",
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
        <div id="contact">
          <LearningGarageCTA />
        </div>
        <AdmissionsCTA />
      </main>

    </div>
  );
};

export default LearningGarage;
