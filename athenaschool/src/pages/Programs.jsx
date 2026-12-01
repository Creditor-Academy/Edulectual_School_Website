import React from "react";
import { Link } from "react-router-dom";
import CourseFinder from "../components/CourseFinder";
import FeeCalculator from "../pages/Admissions/FeeCalculator";
import AdmissionTracker from "../components/AdmissionTracker";

import {
  BookOpen,
  GraduationCap,
  Baby,
  School,
  Globe,
  Code,
  Languages,
  Palette,
  Lightbulb,
  ArrowRight,
  CheckCircle,
  Clock,
  Sparkles,
  Monitor,
  MapPin,
  Star,
  Users,
  Laptop,
} from "lucide-react";

const programmeStages = [
  {
    title: "Early Years",
    subtitle: "Nursery to Kindergarten | Around ages 3–5",
    icon: Baby,
    image: "/assets/images/stage-early.jpg",
    imageAlt: "Young child learning letters in an online class at home",
    color: "border-orange-400",
    description:
      "Short, interactive sessions that build early language, number sense, fine motor skills and confidence on screen, with parents close by.",
    links: [
      { label: "Early Years", to: "/early-years" },
      { label: "Pre-Primary", to: "/pre-primary" },
    ],
  },
  {
    title: "Primary",
    subtitle: "Grades 1–5",
    icon: BookOpen,
    image: "/assets/images/stage-primary.jpg",
    imageAlt: "Primary student watching a lesson on a laptop",
    color: "border-yellow-400",
    description:
      "Reading, writing, maths, science and the wider world, with steady practice and regular feedback.",
    links: [
      { label: "British Primary", to: "/british-primary" },
      { label: "Indian Primary", to: "/primary" },
    ],
  },
  {
    title: "Middle School / Lower Secondary",
    subtitle: "Grades 6–8",
    icon: School,
    image: "/assets/images/stage-lower.jpg",
    imageAlt: "Middle-school student learning on a tablet",
    color: "border-teal-400",
    description:
      "A broader timetable with separate sciences, humanities, languages and computing, plus more independent study.",
    links: [
      {
        label: "British Lower Secondary",
        to: "/british-lower-secondary",
      },
      { label: "Indian Middle School", to: "/middle" },
    ],
  },
  {
    title: "Senior School",
    subtitle: "Grades 9–12",
    icon: GraduationCap,
    image: "/assets/images/stage-igcse.jpg",
    imageAlt: "Student studying with a laptop and headphones",
    color: "border-blue-600",
    description:
      "Qualification years. The British pathway offers International GCSE in Grades 9–10 and International A Level in Grades 11–12. The Indian pathway offers NIOS Secondary and Senior Secondary.",
    links: [
      { label: "IGCSE", to: "/british-upper-secondary" },
      { label: "A Levels", to: "/british-advanced-levels" },
      { label: "NIOS Senior School", to: "/senior-school" },
    ],
  },
];

const enrichmentPrograms = [
  {
    title: "Computational Thinking",
    icon: Code,
    image: "/assets/images/coding.jpg",
    imageAlt: "Boy working on code at a computer",
    color: "border-blue-600",
    description: "Problem solving and coding concepts.",
    to: "/computational-thinking",
  },
  {
    title: "Languages",
    icon: Languages,
    image: "/assets/images/early-letters.jpg",
    imageAlt: "Young child holding a letter card in an online class",
    color: "border-teal-600",
    description: "Additional language choices alongside English.",
    to: "/languages",
  },
  {
    title: "Music & Arts",
    icon: Palette,
    image: "/assets/images/art.jpg",
    imageAlt: "Smiling child painting with bright colours",
    color: "border-yellow-500",
    description: "Creative classes with partner academies.",
    to: "/music-arts-partner",
  },
  {
    title: "Learning Garage",
    icon: Lightbulb,
    image: "/assets/images/robotics.jpg",
    imageAlt: "Boy building a small robot car kit",
    color: "border-orange-500",
    description: "Hands-on robotics and design workshops.",
    to: "/learning-garage",
  },
];

const countries = [
  "India",
  "UAE",
  "Qatar",
  "Oman",
  "Kuwait",
  "Bahrain",
  "United Kingdom",
  "Australia",
  "United States",
  "Canada",
];

function Programs() {
  const trialLink = "/apply-now#free-trial";
  const applyLink = "/apply-now#apply";

  return (
    <div className="min-h-screen overflow-hidden bg-gradient-to-b from-white to-blue-50">
      {/* Admissions Announcement */}
      <div className="bg-blue-950 px-4 py-3 text-center text-sm font-semibold text-white">
        Admissions for 2027–28 are open. Founding families save 25% when they
        enrol by 31 March 2027.
        <Link
          to="/fees"
          className="ml-2 inline-flex items-center gap-1 font-bold text-yellow-300 underline underline-offset-4 hover:text-yellow-200"
        >
          See fees and offers <ArrowRight size={14} />
        </Link>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 text-white">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl" />
        <div className="absolute -bottom-28 -left-20 h-96 w-96 rounded-full bg-indigo-400/20 blur-3xl" />

        <div className="absolute left-[46%] top-16 hidden grid-cols-5 gap-3 opacity-20 lg:grid">
          {Array.from({ length: 25 }).map((_, index) => (
            <span
              key={index}
              className="h-1.5 w-1.5 rounded-full bg-white"
            />
          ))}
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-10 flex flex-wrap items-center gap-2 text-sm text-blue-200"
          >
            <Link to="/" className="transition hover:text-white">
              Home
            </Link>
            <span>›</span>
            <span>Programmes</span>
          </nav>

          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-blue-100">
                <Sparkles size={16} />
                Programmes | Nursery to Grade 12
              </span>

              <h1 className="mb-7 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
                Online School Programmes
                <span className="mt-2 block text-blue-300">
                  from Nursery to Grade 12
                </span>
              </h1>

              <p className="mb-9 max-w-2xl text-lg leading-relaxed text-blue-100 md:text-xl">
                This page brings together every programme at Edulectual K12
                Online School. Start with your child's age or grade, then
                choose the pathway that fits your plans: the Pearson Edexcel
                British pathway or the Indian curriculum pathway with NIOS
                exams. Both are taught live online and follow the same
                curriculum in every country.
              </p>

              <div className="flex flex-col gap-4 sm:flex-row">
                <Link
                  to={trialLink}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 font-bold text-blue-950 shadow-lg transition free-trial-cta free-trial-cta-blue trial-cta-no-hover"
                >
                  Book a free 2-week trial
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to={applyLink}
                  className="inline-flex items-center justify-center rounded-xl border border-white/40 bg-white/10 px-7 py-4 font-bold text-white transition hover:bg-white/20"
                >
                  Apply for 2027–28
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap gap-5 text-sm text-blue-100">
                <span className="flex items-center gap-2">
                  <CheckCircle size={17} className="text-green-300" />
                  Live online classes
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle size={17} className="text-green-300" />
                  British and Indian pathways
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute inset-4 rotate-6 rounded-[2.5rem] bg-blue-400/20" />
              <div className="absolute -left-5 top-10 h-24 w-24 rounded-full border-[12px] border-yellow-300/30" />

              <div className="relative overflow-hidden rounded-[2rem] border-8 border-white/20 bg-white shadow-2xl">
                <img
                  src="/assets/images/tablet-girl.jpg"
                  alt="Girl learning on a tablet at home"
                  className="h-[360px] w-full object-cover sm:h-[440px]"
                />
              </div>

              <div className="absolute -left-3 top-10 flex items-center gap-3 rounded-2xl bg-white p-4 text-gray-900 shadow-xl sm:-left-10">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-100">
                  <span className="relative h-3 w-3 rounded-full bg-red-500">
                    <span className="absolute inset-0 animate-ping rounded-full bg-red-400 opacity-60" />
                  </span>
                </span>
                <span className="font-bold">
                  Live online classes
                  <small className="block font-medium text-gray-500">
                    Nursery to Grade 12
                  </small>
                </span>
              </div>

              <div className="absolute -bottom-5 -right-2 flex items-center gap-3 rounded-2xl bg-white p-4 text-gray-900 shadow-xl sm:-right-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-100 text-2xl text-yellow-600">
                  ★
                </span>
                <span className="font-bold">
                  Admissions open
                  <small className="block font-medium text-gray-500">
                    2027–28
                  </small>
                </span>
              </div>
            </div>
          </div>
        </div>

        <svg
          className="absolute bottom-0 left-0 h-12 w-full"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 50 C240 90 480 10 720 40 S1200 80 1440 30 V80 H0Z"
            fill="#ffffff"
          />
        </svg>
      </section>

      {/* Programme Finder */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="text-sm font-bold uppercase tracking-wider text-blue-600">
              Find your starting point
            </span>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Find the Right Programme
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-gray-600">
              Find the right learning programme for your child's age, grade and
              educational pathway.
            </p>
          </div>

          <CourseFinder />
        </div>
      </section>

      {/* Programmes by Stage */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="text-sm font-bold uppercase tracking-wider text-blue-600">
              Nursery to Grade 12
            </span>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Programmes by Stage
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-gray-600">
              From early learning to qualification years, our programmes
              support students at every stage of their academic journey.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {programmeStages.map((programme) => {
              const Icon = programme.icon;

              return (
                <article
                  key={programme.title}
                  className={`group overflow-hidden rounded-3xl border border-gray-200 border-t-4 ${programme.color} bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl`}
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={programme.image}
                      alt={programme.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-gray-950/50 to-transparent" />

                    <div className="absolute bottom-5 left-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-blue-700 shadow-lg">
                      <Icon size={28} />
                    </div>
                  </div>

                  <div className="p-7 md:p-8">
                    <h3 className="text-2xl font-bold text-gray-900">
                      {programme.title}
                    </h3>

                    <p className="mt-2 font-semibold text-blue-600">
                      {programme.subtitle}
                    </p>

                    <p className="mt-4 leading-relaxed text-gray-600">
                      {programme.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {programme.links.map((link) => (
                        <Link
                          key={link.to}
                          to={link.to}
                          className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-800 transition hover:bg-blue-100"
                        >
                          {link.label}
                          <ArrowRight size={14} />
                        </Link>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Enrichment Programmes */}
      <section className="bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="text-sm font-bold uppercase tracking-wider text-orange-600">
              Beyond the timetable
            </span>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Enrichment Programmes
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-gray-600">
              Learning extends beyond academic subjects. Our enrichment
              programmes encourage creativity, curiosity, innovation and
              practical skills.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {enrichmentPrograms.map((programme) => {
              const Icon = programme.icon;

              return (
                <Link
                  key={programme.title}
                  to={programme.to}
                  className={`group overflow-hidden rounded-2xl border border-gray-100 border-t-4 ${programme.color} bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl`}
                >
                  <div className="h-44 overflow-hidden">
                    <img
                      src={programme.image}
                      alt={programme.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                  </div>

                  <div className="p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                      <Icon size={25} />
                    </div>

                    <h3 className="text-xl font-bold text-gray-900">
                      {programme.title}
                    </h3>

                    <p className="mt-3 leading-relaxed text-gray-600">
                      {programme.description}
                    </p>

                    <span className="mt-5 inline-flex items-center gap-2 font-bold text-blue-700">
                      Explore programme
                      <ArrowRight
                        size={17}
                        className="transition group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* How to Choose Your Pathway */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="text-sm font-bold uppercase tracking-wider text-blue-600">
              Choose your learning route
            </span>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              How to Choose Your Pathway
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-gray-600">
              Choose a programme that aligns with your child's future academic
              plans, educational goals and possible relocation.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* British Pathway */}
            <div className="rounded-3xl border border-blue-200 bg-blue-50 p-8 md:p-10">
              <div className="mb-6 flex items-center gap-4">
                <div className="rounded-2xl bg-blue-600 p-4 text-white">
                  <Globe size={30} />
                </div>

                <h3 className="text-2xl font-bold text-gray-900">
                  British Pathway
                </h3>
              </div>

              <p className="leading-relaxed text-gray-700">
                If you expect to move countries or are aiming for universities
                abroad, the British pathway is usually the simpler choice.
                Pearson Edexcel International GCSE and International A Level
                qualifications offer an internationally oriented route.
              </p>

              <div className="mt-6 flex items-start gap-3">
                <CheckCircle
                  className="mt-1 shrink-0 text-blue-600"
                  size={20}
                />
                <p className="text-gray-700">
                  International GCSE and International A Level qualifications.
                </p>
              </div>

              <Link
                to="/pathway"
                className="mt-8 inline-flex items-center gap-2 font-bold text-blue-700 transition hover:text-blue-900"
              >
                Explore the British pathway
                <ArrowRight size={18} />
              </Link>
            </div>

            {/* Indian Pathway */}
            <div className="rounded-3xl border border-green-200 bg-green-50 p-8 md:p-10">
              <div className="mb-6 flex items-center gap-4">
                <div className="rounded-2xl bg-green-600 p-4 text-white">
                  <BookOpen size={30} />
                </div>

                <h3 className="text-2xl font-bold text-gray-900">
                  Indian Pathway
                </h3>
              </div>

              <p className="leading-relaxed text-gray-700">
                If your child is likely to continue in the Indian education
                system, the NIOS pathway keeps that route open through
                Secondary and Senior Secondary examinations.
              </p>

              <div className="mt-6 flex items-start gap-3">
                <CheckCircle
                  className="mt-1 shrink-0 text-green-600"
                  size={20}
                />
                <p className="text-gray-700">
                  Indian curriculum pathway with NIOS examinations.
                </p>
              </div>

              <Link
                to="/ncf-india"
                className="mt-8 inline-flex items-center gap-2 font-bold text-green-700 transition hover:text-green-900"
              >
                Explore the Indian pathway
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-blue-100 bg-blue-50 p-7 text-center">
            <h3 className="text-xl font-bold text-gray-900">
              Not sure which pathway to choose?
            </h3>

            <p className="mx-auto mt-3 max-w-2xl text-gray-600">
              Our admissions team can help you decide on a short call.
            </p>

            <Link
              to="/contact"
              className="mt-5 inline-flex items-center gap-2 font-bold text-blue-700 transition hover:text-blue-900"
            >
              Talk to our admissions team
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Same Curriculum in Every Country */}
      <section className="bg-gradient-to-br from-blue-950 to-indigo-950 py-16 text-white md:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="text-sm font-bold uppercase tracking-wider text-blue-300">
              Global Learning
            </span>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Same Curriculum in Every Country
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-blue-100">
              Each programme follows the same curriculum whether your family
              lives in India, the UAE, Qatar, Oman, Kuwait, Bahrain, the UK,
              Australia, the US or Canada.
            </p>

            <p className="mt-5 leading-relaxed text-blue-100">
              Classes are arranged in batches by time zone, so lessons fit your
              day, and a move abroad does not mean a change of school.
            </p>

            <div className="mt-8 flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-5">
              <div className="rounded-xl bg-white/10 p-3">
                <Monitor size={26} className="text-blue-200" />
              </div>

              <div>
                <p className="font-bold text-white">
                  Fully online learning
                </p>
                <p className="mt-1 text-sm text-blue-200">
                  Live classes from wherever your family lives.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {countries.map((country) => (
              <div
                key={country}
                className="rounded-2xl border border-white/20 bg-white/10 p-5 text-center backdrop-blur-sm transition hover:bg-white/20"
              >
                <Globe
                  size={23}
                  className="mx-auto mb-3 text-blue-300"
                />
                <span className="text-sm font-semibold text-white sm:text-base">
                  {country}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fees Section */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="text-sm font-bold uppercase tracking-wider text-blue-600">
              Tuition & Planning
            </span>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Fees by Programme
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-gray-600">
              Annual tuition depends on grade band, pathway and country.
              2027–28 fees for each band are listed on our fees page, starting
              from ₹71,000 a year in India and USD 2,200 a year for
              international families.
            </p>
          </div>

          <FeeCalculator />

          <div className="mt-8 rounded-3xl border border-blue-100 bg-blue-50 p-7 md:p-9">
            <div className="flex flex-col gap-5 md:flex-row md:items-center">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white">
                <Star size={28} />
              </div>

              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900">
                  Discounts & Scholarships
                </h3>

                <p className="mt-3 leading-relaxed text-gray-600">
                  Founding-family, early-bird, sibling, referral and switch-over
                  discounts apply to every programme, and scholarships of up
                  to 50% are available.
                </p>
              </div>

              <Link
                to="/fees"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-bold text-white transition hover:bg-blue-700"
              >
                View all fees
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trial Section */}
      <section className="bg-blue-50 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-lg">
            <div className="grid items-center lg:grid-cols-2">
              <div className="p-8 md:p-12">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                  <Clock size={32} />
                </div>

                <span className="text-sm font-bold uppercase tracking-wider text-blue-600">
                  Experience a real lesson
                </span>

                <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
                  Try Any Programme First
                </h2>

                <p className="mt-5 text-lg leading-relaxed text-gray-600">
                  Every programme offers a free 2-week trial or demo class, so
                  your child can meet the teachers and try a real lesson before
                  you apply.
                </p>

                <Link
                  to={trialLink}
                  className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-md transition free-trial-cta trial-cta-no-hover"
                >
                  Book a free 2-week trial
                  <ArrowRight size={18} />
                </Link>
              </div>

              <div className="relative h-72 lg:h-full lg:min-h-[390px]">
                <img
                  src="/assets/images/family-india.jpg"
                  alt="Family at home with a laptop and drawing activities"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent lg:bg-gradient-to-l lg:from-transparent lg:to-blue-950/10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Admission Tracker */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AdmissionTracker />
        </div>
      </section>

      {/* Explore More */}
      <section className="bg-gradient-to-br from-orange-50 to-rose-50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
            Explore More
          </h2>

          <div className="mt-7 flex flex-wrap gap-3">
            {[
              { label: "Early Years programme", to: "/early-years" },
              { label: "British Primary", to: "/british-primary" },
              { label: "Online Middle School", to: "/middle" },
              {
                label: "International GCSE online",
                to: "/british-upper-secondary",
              },
              { label: "NIOS Senior School", to: "/senior-school" },
              { label: "British vs Indian pathway", to: "/pathway" },
            ].map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="rounded-full border border-orange-100 bg-white px-5 py-3 text-sm font-bold text-gray-800 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
              >
                {item.label}
                <ArrowRight size={14} className="ml-2 inline" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final Admissions CTA */}
      <section className="bg-white px-4 py-16 md:py-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 text-white shadow-2xl">
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-indigo-400/20 blur-3xl" />

          <div className="relative grid items-center gap-10 p-8 md:p-12 lg:grid-cols-5 lg:p-16">
            <div className="lg:col-span-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-blue-200">
                <Sparkles size={16} />
                Admissions Open
              </span>

              <h2 className="mt-6 text-3xl font-bold leading-tight md:text-5xl">
                Admissions for 2027–28 Are Open
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-blue-100">
                Try a free 2-week trial class with our teachers, then apply
                when you are ready. The ₹999 / USD 12 registration fee is
                waived during our launch.
              </p>

              <p className="mt-4 text-blue-100">
                Annual fees from{" "}
                <strong className="text-white">₹71,000</strong> (India) /{" "}
                <strong className="text-white">USD 2,200</strong>{" "}
                (international families).
                <Link
                  to="/fees"
                  className="ml-2 font-bold text-yellow-300 underline underline-offset-4 hover:text-yellow-200"
                >
                  See full fees
                </Link>
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link
                  to={trialLink}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 font-bold text-blue-950 shadow-lg transition free-trial-cta free-trial-cta-blue trial-cta-no-hover"
                >
                  Book a free 2-week trial
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to={applyLink}
                  className="inline-flex items-center justify-center rounded-xl border border-white/40 bg-white/10 px-7 py-4 font-bold text-white transition hover:bg-white/20"
                >
                  Apply for 2027–28
                </Link>
              </div>
            </div>

            <div className="relative lg:col-span-2">
              <div className="absolute -inset-3 rotate-3 rounded-3xl bg-white/10" />
              <img
                src="/assets/images/family-india.jpg"
                alt="Family at home with a laptop and drawing activities"
                loading="lazy"
                className="relative h-64 w-full rounded-3xl object-cover shadow-xl md:h-80"
              />

              <div className="absolute -bottom-5 -left-4 flex items-center gap-3 rounded-2xl bg-white p-4 text-gray-900 shadow-xl">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-700">
                  <Users size={25} />
                </div>
                <div>
                  <p className="font-bold">A place to learn</p>
                  <p className="text-sm text-gray-500">
                    From home, anywhere
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Programs;