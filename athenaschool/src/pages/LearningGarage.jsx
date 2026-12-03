import React from "react";
import { Link } from "react-router-dom";
import {
  Star,
  Cpu,
  Wrench,
  Lightbulb,
  Brain,
  ShieldCheck,
  Monitor,
  Clock,
  MapPin,
  Tag,
  Users,
  Award,
  Mail,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import LearningGarageNavbar from "../components/LearningGarage/LearningGarageNavbar";
import LearningGarageHero from "../components/LearningGarage/LearningGarageHero";
import LearningGarageAbout from "../components/LearningGarage/LearningGarageAbout";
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
import LearningGarageFooter from "../components/LearningGarage/LearningGarageFooter";

/* =========================================================
   LEARNING GARAGE DATA
========================================================= */

const workshops = [
  {
    title: "Robotics",
    description: "Build and program simple robots that sense and move.",
    icon: Star,
    color: "bg-[#FF6B81]",
    light: "bg-[#FFF0F2]",
  },
  {
    title: "Electronics",
    description: "Explore circuits, sensors, LEDs and motors safely.",
    icon: Cpu,
    color: "bg-[#FFD166]",
    light: "bg-[#FFF8E5]",
  },
  {
    title: "Tinkering",
    description: "Take apart, repair and remake everyday objects.",
    icon: Wrench,
    color: "bg-[#38BFA7]",
    light: "bg-[#E8FAF5]",
  },
  {
    title: "Design",
    description: "Learn sketching, prototyping and 3D design.",
    icon: Lightbulb,
    color: "bg-[#8B7CF6]",
    light: "bg-[#F0EEFF]",
  },
  {
    title: "AI and IoT",
    description: "Discover how smart devices sense, connect and make decisions.",
    icon: Brain,
    color: "bg-[#55A7E8]",
    light: "bg-[#EAF5FF]",
  },
  {
    title: "Capstone Projects",
    description: "Create a final project combining several practical skills.",
    icon: ShieldCheck,
    color: "bg-[#F59E55]",
    light: "bg-[#FFF2E8]",
  },
];

const garageHighlights = [
  {
    title: "How programmes run",
    description:
      "Programmes are short and modular, allowing children to explore one area before progressing to more advanced projects.",
    note: "[PLACEHOLDER: confirm duration, age bands, batch sizes and fees.]",
    icon: Monitor,
    color: "bg-[#55A7E8]",
  },
  {
    title: "Why learning by doing helps",
    description:
      "Building something real turns abstract ideas into understanding. Children practise problem-solving, patience and teamwork while experiencing the satisfaction of seeing their ideas work.",
    icon: Clock,
    color: "bg-[#FF8A65]",
  },
  {
    title: "Location",
    description:
      "Learning Garage, 110 Grace Towers, 1st Floor, Old Madras Road, Halasuru, Bengaluru 560038.",
    note: "[PLACEHOLDER: Farah to confirm address, opening hours and the Pune location.]",
    icon: MapPin,
    color: "bg-[#38BFA7]",
  },
  {
    title: "Book a session",
    description:
      "Contact us to book a trial workshop or ask about the next batch.",
    note: "Booking phone: [PLACEHOLDER: confirm or replace +91 96632 13636.]",
    icon: Mail,
    color: "bg-[#8B7CF6]",
  },
  {
    title: "Who Learning Garage is for",
    description:
      "For children who enjoy building, fixing and experimenting, learn best with their hands, or want to explore robotics and electronics. No previous experience is needed. Activities are grouped by age to make them challenging but achievable.",
    note: "[PLACEHOLDER: confirm age bands and eligibility.]",
    icon: Users,
    color: "bg-[#F59E55]",
  },
  {
    title: "What children take home",
    description:
      "Each programme ends with a finished project, a skill certificate and a short instructor note explaining what your child did well and could explore next.",
    icon: Award,
    color: "bg-[#FF6B81]",
  },
];

const exploreLinks = [
  {
    label: "Computational thinking",
    href: "/computational-thinking",
  },
  {
    label: "Athena AI School school and skills",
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
   ANNOUNCEMENT BAR
========================================================= */

const LearningGarageAnnouncement = () => {
  return (
    <div className="relative z-50 flex flex-col items-center justify-center gap-1 bg-[#14215B] px-4 py-3 text-center text-sm font-semibold text-white sm:flex-row sm:gap-2">
      <span>
        Admissions for 2027-28 are open. Founding families save 25% when they
        enrol by 31 March 2027.
      </span>

      <Link
        to="/fees"
        className="inline-flex items-center gap-1 font-extrabold text-[#FFD166] transition hover:text-white"
      >
        See fees and offers <ArrowRight size={15} />
      </Link>
    </div>
  );
};

/* =========================================================
   WORKSHOPS SECTION
========================================================= */

const LearningGarageWorkshopSection = () => {
  return (
    <section
      id="workshops"
      className="relative overflow-hidden bg-[#EDF8FF] px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-[#BDE8FF]/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#FFE3B5]/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-extrabold text-[#1685C5] shadow-sm">
            <Sparkles size={16} />
            Explore and create
          </span>

          <h2 className="font-['Fredoka'] text-3xl font-bold text-[#14215B] sm:text-4xl lg:text-5xl">
            Workshops at Learning Garage
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
            Practical workshops that encourage children to experiment, solve
            problems and turn their ideas into something real.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {workshops.map((workshop, index) => {
            const Icon = workshop.icon;

            return (
              <article
                key={workshop.title}
                className={`${workshop.light} group rounded-[28px] border border-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl`}
              >
                <div
                  className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${workshop.color} text-white shadow-md transition duration-300 group-hover:rotate-6`}
                >
                  <Icon size={27} strokeWidth={2.2} />
                </div>

                <span className="mb-2 block text-xs font-extrabold uppercase tracking-[0.18em] text-slate-400">
                  Workshop 0{index + 1}
                </span>

                <h3 className="font-['Fredoka'] text-2xl font-bold text-[#14215B]">
                  {workshop.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {workshop.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* =========================================================
   LEARNING GARAGE INFORMATION SECTION
========================================================= */

const LearningGarageInformationSection = () => {
  return (
    <section
      id="garage-information"
      className="bg-[#EAF9F3] px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full bg-white px-5 py-2 text-sm font-extrabold text-[#249A7F] shadow-sm">
            Everything you need to know
          </span>

          <h2 className="font-['Fredoka'] text-3xl font-bold text-[#14215B] sm:text-4xl lg:text-5xl">
            A space to learn by doing
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
            From the first experiment to a completed project, every experience
            is designed to help children build confidence and practical skills.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {garageHighlights.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="group rounded-[26px] border border-white bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div
                  className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl ${item.color} text-white`}
                >
                  <Icon size={24} />
                </div>

                <h3 className="font-['Fredoka'] text-xl font-bold text-[#14215B] sm:text-2xl">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                  {item.description}
                </p>

                {item.title === "Book a session" && (
                  <a
                    href="mailto:farah@lmsathena.com"
                    className="mt-4 inline-flex items-center gap-2 break-all font-bold text-[#1685C5] hover:text-[#14215B]"
                  >
                    farah@lmsathena.com
                    <ArrowRight size={16} />
                  </a>
                )}

                {item.note && (
                  <p className="mt-4 rounded-xl bg-[#FFF8E5] px-3 py-2 text-xs font-semibold leading-5 text-[#9A6B19]">
                    {item.note}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* =========================================================
   EXPLORE MORE SECTION
========================================================= */

const LearningGarageExploreSection = () => {
  return (
    <section className="bg-[#FFF2E8] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="mb-3 inline-block text-sm font-extrabold uppercase tracking-widest text-[#E58B4C]">
              Keep exploring
            </span>

            <h2 className="font-['Fredoka'] text-3xl font-bold text-[#14215B] sm:text-4xl">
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

/* =========================================================
   ADMISSIONS CTA BAND
========================================================= */

const LearningGarageAdmissionsBand = () => {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[36px] bg-gradient-to-br from-[#14215B] via-[#174A8B] to-[#1685C5] px-7 py-12 shadow-xl sm:px-12 lg:px-16 lg:py-16">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border-[35px] border-white/10" />
        <div className="pointer-events-none absolute -bottom-28 left-1/3 h-72 w-72 rounded-full bg-[#FFD166]/10 blur-2xl" />

        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-bold text-[#FFD166]">
              <Star size={16} />
              Admissions 2027-28
            </span>

            <h2 className="font-['Fredoka'] text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Admissions for 2027-28 are open
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg">
              Try a free 2-week trial class with our teachers, then apply when
              you are ready. The{" "}
              <span className="font-extrabold text-[#FFD166]">₹999</span> /{" "}
              <span className="font-extrabold text-[#FFD166]">USD 12</span>{" "}
              registration fee is waived during our launch.
            </p>

            <p className="mt-4 text-sm leading-7 text-blue-100 sm:text-base">
              Annual fees from{" "}
              <span className="font-extrabold text-white">₹71,000</span> (India)
              /{" "}
              <span className="font-extrabold text-white">USD 2,200</span>{" "}
              (international families).
              <Link
                to="/fees"
                className="ml-2 inline-flex items-center gap-1 font-extrabold text-[#FFD166] hover:text-white"
              >
                See full fees <ArrowRight size={15} />
              </Link>
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/apply-now#free-trial"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FFD166] px-7 py-4 font-extrabold text-[#14215B] shadow-lg transition free-trial-cta free-trial-cta-blue trial-cta-no-hover"
              >
                Book a free 2-week trial
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/apply-now#apply"
                className="inline-flex items-center justify-center rounded-full border border-white/50 bg-white/10 px-7 py-4 font-extrabold text-white transition hover:bg-white hover:text-[#14215B] apply-2027-28-cta"
              >
                Apply for 2027-28
              </Link>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="absolute -left-5 -top-5 h-20 w-20 rounded-full bg-[#FFD166]" />

            <img
              src="/assets/images/boy-wave.jpg"
              alt="Boy waving to his online class"
              loading="lazy"
              className="relative z-10 h-[340px] w-full rounded-[30px] object-cover shadow-2xl"
            />

            <div className="absolute -bottom-5 -right-5 z-20 rounded-2xl bg-white px-5 py-4 shadow-xl">
              <p className="font-['Fredoka'] text-xl font-bold text-[#14215B]">
                Learn. Build. Create.
              </p>
              <p className="text-sm font-semibold text-slate-500">
                Skills for tomorrow
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* =========================================================
   MAIN LEARNING GARAGE PAGE
========================================================= */

const LearningGarage = () => {
  return (
    <div className="min-h-screen overflow-hidden bg-white font-['Nunito'] text-[#26324B]">
      <LearningGarageAnnouncement />

      <LearningGarageNavbar />

      <main>
        {/* Hero */}
        <div id="home">
          <LearningGarageHero />
        </div>

        {/* Introduction */}
        <div id="about">
          <LearningGarageAbout />
        </div>

        {/* Workshop categories from the HTML page */}
        <LearningGarageWorkshopSection />

        {/* Existing programmes component */}
        <div id="programs">
          <LearningGaragePrograms />
        </div>

        {/* Practical information from the HTML page */}
        <LearningGarageInformationSection />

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

        {/* Admissions information and CTA */}
        <LearningGarageAdmissionsBand />

        <div id="contact">
          <LearningGarageCTA />
        </div>
      </main>

      <LearningGarageFooter />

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