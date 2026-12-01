import React from "react";
import { Link } from "react-router-dom";
import {
  Download,
  FileText,
  Award,
  Shield,
  BookOpen,
  ExternalLink,
  ArrowRight,
  CalendarDays,
  Users,
  Lightbulb,
  Monitor,
  Clock,
  Star,
  CheckCircle,
  GraduationCap,
} from "lucide-react";

const ResourcesDownloads = () => {
  const prospectiveResources = [
    {
      title: "Prospectus 2027-28",
      description:
        "Explore Edulectual K12 Online School, our curriculum pathways, learning stages, online classes, fees, offers and admissions process.",
      icon: BookOpen,
      color: "bg-blue-500",
      file: null,
      placeholder: "[PLACEHOLDER: link to real PDF]",
    },
    {
      title: "Fee Sheet 2027-28",
      description:
        "View the fee structure, available discounts and payment details for the 2027-28 academic year.",
      icon: FileText,
      color: "bg-pink-500",
      file: null,
      placeholder: "[PLACEHOLDER: link, publish once fees are final]",
    },
    {
      title: "Pathway Guide",
      description:
        "Understand the differences between our Pearson Edexcel British curriculum and Indian curriculum pathway with NIOS examinations.",
      icon: Users,
      color: "bg-purple-500",
      file: null,
      placeholder: "[PLACEHOLDER: link]",
    },
    {
      title: "Academic Calendar 2027-28",
      description:
        "Stay informed about important academic dates, school activities, schedules and planned events.",
      icon: CalendarDays,
      color: "bg-orange-500",
      file: null,
      placeholder: "[PLACEHOLDER: link]",
    },
  ];

  const admissionResources = [
    {
      title: "Application Checklist",
      description:
        "Find the documents and information required to complete your child's admission application.",
      icon: FileText,
      placeholder: "[PLACEHOLDER: link]",
    },
    {
      title: "Device and Internet Requirements",
      description:
        "Check the device, connectivity and technical requirements needed for a smooth online learning experience.",
      icon: Monitor,
      placeholder: "[PLACEHOLDER: link]",
    },
  ];

  const familyResources = [
    {
      title: "Sample Progress Report",
      description:
        "See a sample of how student learning, progress and academic performance may be reported.",
      icon: FileText,
      color: "bg-blue-500",
      placeholder: "[PLACEHOLDER: link]",
    },
    {
      title: "Transfer Certificate Request Form",
      description:
        "Use the transfer certificate request form to request student academic documentation.",
      icon: FileText,
      color: "bg-purple-500",
      placeholder: "[PLACEHOLDER: link]",
    },
    {
      title: "Parent Handbook",
      description:
        "Access helpful information, guidance and expectations for families enrolled at Edulectual K12 Online School.",
      icon: BookOpen,
      color: "bg-orange-500",
      placeholder: "[PLACEHOLDER: link]",
    },
  ];

  const informationCards = [
    {
      title: "Certificates",
      description:
        "View certificates and registrations held by Edulectual K12 Online School, with issuing organisations and certificate details.",
      icon: Award,
      color: "bg-blue-500",
      placeholder:
        "[PLACEHOLDER: only certificates Edulectual K12 actually holds, e.g. exam-board registration, with issuer and number.]",
    },
    {
      title: "Can't Find What You Need?",
      description:
        "Ask our admissions team and we will send you the document or information you need.",
      icon: Clock,
      color: "bg-pink-500",
    },
    {
      title: "Using the Prospectus",
      description:
        "The prospectus gives a full overview of Edulectual K12 Online School: our two pathways, the stages from Nursery to Grade 12, how online classes work, fees and offers for 2027-28 and how to apply. It is a useful document to share with other family members who are part of the decision.",
      icon: BookOpen,
      color: "bg-purple-500",
    },
    {
      title: "Keeping Documents Up to Date",
      description:
        "Fees, dates and policies change from year to year. Each document shows the academic year and the date it was last updated. If you downloaded a copy earlier, please check that you have the latest version before relying on it.",
      icon: FileText,
      color: "bg-orange-500",
    },
    {
      title: "Accessible Formats",
      description:
        "If you need a document in a different format, such as larger text or a plain-text version, ask our team and we will provide it.",
      icon: Users,
      color: "bg-green-500",
    },
    {
      title: "Request a Printed Copy",
      description:
        "If you would prefer a printed prospectus, ask our admissions team.",
      icon: Lightbulb,
      color: "bg-indigo-500",
      placeholder:
        "[PLACEHOLDER: confirm whether printed copies are available.]",
    },
  ];

  const ResourceCard = ({ resource, index }) => {
    const Icon = resource.icon;

    return (
      <article
        key={resource.title}
        className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-blue-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
      >
        <div
          className={`${resource.color} mb-5 flex h-14 w-14 items-center justify-center rounded-2xl shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
        >
          <Icon className="h-7 w-7 text-white" />
        </div>

        <h3 className="mb-3 font-['Fredoka'] text-xl font-semibold text-slate-800">
          {resource.title}
        </h3>

        <p className="mb-5 flex-grow text-sm leading-7 text-slate-600">
          {resource.description}
        </p>

        {resource.placeholder && (
          <div className="mb-4 rounded-xl border border-dashed border-amber-300 bg-amber-50 px-3 py-2">
            <p className="text-xs leading-5 text-amber-800">
              {resource.placeholder}
            </p>
          </div>
        )}

        {resource.file ? (
          <a
            href={resource.file}
            download
            className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
          >
            <Download className="h-4 w-4" />
            Download PDF
          </a>
        ) : (
          <div className="mt-auto flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-500">
            <FileText className="h-4 w-4" />
            Document link to be added
          </div>
        )}

        <div className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-gradient-to-r from-blue-500 to-cyan-400 transition-transform duration-300 group-hover:scale-x-100" />
      </article>
    );
  };

  return (
    <main className="min-h-screen overflow-hidden bg-white font-['Nunito']">
      {/* Announcement */}
      <div className="bg-gradient-to-r from-blue-700 to-indigo-700 px-4 py-3 text-center text-sm font-bold text-white">
        Admissions for 2027-28 are open. Founding families save 25% when they
        enrol by 31 March 2027.{" "}
        <Link
          to="/fees"
          className="ml-1 inline-flex items-center gap-1 underline underline-offset-4 transition hover:text-yellow-300"
        >
          See fees and offers <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100 py-16 md:py-24">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-pink-200/30 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-blue-300/30 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-10 flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-500"
          >
            <Link to="/" className="transition hover:text-blue-600">
              Home
            </Link>
            <span>›</span>
            <Link to="/resources" className="transition hover:text-blue-600">
              Help &amp; Contact
            </Link>
            <span>›</span>
            <span className="text-blue-700">Prospectus and Downloads</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-extrabold text-blue-700 shadow-sm">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                Prospectus and Downloads
              </span>

              <h1 className="mb-6 font-['Fredoka'] text-4xl font-bold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Online School Prospectus and{" "}
                <span className="text-blue-600">Downloads</span>
              </h1>

              <p className="max-w-xl text-lg leading-8 text-slate-600">
                Download the documents you need to learn about Edulectual K12
                Online School or to complete your child's admission. All files
                are PDFs unless stated, and we update them for each academic
                year.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#prospective-families"
                  className="download-prospectus-cta inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-extrabold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
                >
                  <Download className="h-5 w-5" />
                  Download the Prospectus
                </a>

                <Link
                  to="/apply-now#free-trial"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-blue-600 bg-white px-7 py-4 font-extrabold text-blue-700 transition free-trial-cta free-trial-cta-blue trial-cta-no-hover"
                >
                  Book a Free 2-Week Trial
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Hero image */}
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute inset-4 rotate-6 rounded-[3rem] bg-blue-200/70" />

              <div className="relative overflow-hidden rounded-[2.5rem] border-8 border-white shadow-2xl">
                <img
                  src="/assets/images/reading.jpg"
                  alt="Parent and child reading a colourful book"
                  className="h-[360px] w-full object-cover sm:h-[440px]"
                />
              </div>

              <div className="absolute -left-5 top-12 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl sm:-left-10">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-pink-100">
                  <span className="h-3 w-3 animate-pulse rounded-full bg-pink-500" />
                </span>
                <span className="text-sm font-extrabold text-slate-800">
                  Live online classes
                  <small className="block font-semibold text-slate-500">
                    Nursery to Grade 12
                  </small>
                </span>
              </div>

              <div className="absolute -right-3 bottom-10 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl sm:-right-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-100 text-xl text-yellow-600">
                  ★
                </span>
                <span className="text-sm font-extrabold text-slate-800">
                  Admissions open
                  <small className="block font-semibold text-slate-500">
                    2027-28
                  </small>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Prospective Families */}
      <section
        id="prospective-families"
        className="bg-sky-50 py-16 md:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="mb-3 inline-block rounded-full bg-blue-100 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-blue-700">
              Start exploring
            </span>
            <h2 className="font-['Fredoka'] text-3xl font-bold text-slate-900 md:text-4xl">
              For Prospective Families
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
              Explore the key documents that introduce our school, explain our
              pathways and help you plan for the 2027-28 academic year.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {prospectiveResources.map((resource, index) => (
              <ResourceCard
                resource={resource}
                index={index}
                key={resource.title}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Admission Resources */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="mb-3 inline-block rounded-full bg-green-100 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-green-700">
              Get ready to apply
            </span>
            <h2 className="font-['Fredoka'] text-3xl font-bold text-slate-900 md:text-4xl">
              For Admission
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-slate-600">
              Prepare the information and technical requirements needed before
              starting your child's application.
            </p>
          </div>

          <ul className="mb-8 space-y-4">
            {admissionResources.map((resource) => (
              <li
                key={resource.title}
                className="flex flex-col gap-3 rounded-2xl border border-blue-100 bg-blue-50/60 p-5 sm:flex-row sm:items-center"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
                  <resource.icon className="h-6 w-6" />
                </span>

                <div className="flex-grow">
                  <h3 className="font-extrabold text-slate-800">
                    {resource.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {resource.description}
                  </p>
                </div>

                <span className="rounded-lg border border-dashed border-amber-300 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800">
                  {resource.placeholder}
                </span>
              </li>
            ))}
          </ul>

          <Link
            to="/apply-now#apply"
            className="inline-flex items-center gap-2 font-extrabold text-blue-700 transition hover:gap-3"
          >
            Start your application
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Current Families */}
      <section className="bg-gradient-to-br from-orange-50 to-pink-50 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="mb-3 inline-block rounded-full bg-orange-100 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-orange-700">
              Family resources
            </span>
            <h2 className="font-['Fredoka'] text-3xl font-bold text-slate-900 md:text-4xl">
              For Current Families
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
              Helpful documents and forms for families who are already part of
              the Edulectual K12 community.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {familyResources.map((resource, index) => (
              <ResourceCard
                resource={resource}
                index={index}
                key={resource.title}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Policies */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-blue-100 bg-slate-50 p-7 md:p-10">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg">
                <Shield className="h-8 w-8" />
              </div>

              <div className="flex-grow">
                <h2 className="font-['Fredoka'] text-2xl font-bold text-slate-900 md:text-3xl">
                  Policies
                </h2>
                <p className="mt-2 leading-7 text-slate-600">
                  Review our privacy policy, safeguarding policy, fee policy
                  and refund policy.
                </p>
              </div>

              <span className="rounded-xl border border-dashed border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-800">
                [PLACEHOLDER: links]
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Information Cards */}
      <section className="bg-emerald-50 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="mb-3 inline-block rounded-full bg-emerald-100 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-emerald-700">
              Helpful information
            </span>
            <h2 className="font-['Fredoka'] text-3xl font-bold text-slate-900 md:text-4xl">
              Document Help and Information
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {informationCards.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-3xl border border-white bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div
                    className={`${item.color} mb-5 flex h-14 w-14 items-center justify-center rounded-2xl text-white`}
                  >
                    <Icon className="h-7 w-7" />
                  </div>

                  <h3 className="mb-3 font-['Fredoka'] text-xl font-semibold text-slate-800">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>

                  {item.placeholder && (
                    <div className="mt-4 rounded-xl border border-dashed border-amber-300 bg-amber-50 p-3 text-xs leading-5 text-amber-800">
                      {item.placeholder}
                    </div>
                  )}

                  {item.title === "Can't Find What You Need?" && (
                    <Link
                      to="/contact"
                      className="mt-5 inline-flex items-center gap-2 font-extrabold text-blue-700 transition hover:gap-3"
                    >
                      Contact our team
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Explore More */}
      <section className="bg-orange-50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 font-['Fredoka'] text-2xl font-bold text-slate-900">
            Explore More
          </h2>

          <div className="flex flex-wrap gap-3">
            {[
              { label: "Fees for 2027-28", to: "/fees" },
              { label: "How to Apply", to: "/apply-now" },
              {
                label: "Accreditation and Affiliations",
                to: "/affiliations-accreditation",
              },
              { label: "Contact Admissions", to: "/contact" },
            ].map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="rounded-full border border-blue-100 bg-white px-5 py-3 text-sm font-bold text-blue-700 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:bg-blue-600 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Admissions CTA */}
      <section className="bg-white px-4 py-16 md:py-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 shadow-2xl">
          <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-28 left-1/3 h-80 w-80 rounded-full bg-cyan-300/10 blur-2xl" />

          <div className="relative grid items-center gap-10 p-8 md:p-12 lg:grid-cols-5 lg:p-16">
            <div className="lg:col-span-3">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-bold text-white">
                <CheckCircle className="h-4 w-4" />
                Admissions Open
              </span>

              <h2 className="mb-5 font-['Fredoka'] text-3xl font-bold text-white md:text-4xl lg:text-5xl">
                Admissions for 2027-28 Are Open
              </h2>

              <p className="mb-5 max-w-2xl text-base leading-8 text-blue-100 md:text-lg">
                Try a free 2-week trial class with our teachers, then apply
                when you are ready. The{" "}
                <span className="font-extrabold text-yellow-300">₹999</span> /{" "}
                <span className="font-extrabold text-yellow-300">USD 12</span>{" "}
                registration fee is waived during our launch.
              </p>

              <p className="mb-8 text-sm font-semibold text-blue-100 md:text-base">
                Annual fees from{" "}
                <span className="font-extrabold text-yellow-300">
                  ₹71,000
                </span>{" "}
                (India) /{" "}
                <span className="font-extrabold text-yellow-300">
                  USD 2,200
                </span>{" "}
                (international families).{" "}
                <Link
                  to="/fees"
                  className="inline-flex items-center gap-1 font-extrabold text-white underline underline-offset-4 hover:text-yellow-300"
                >
                  See full fees <ArrowRight className="h-4 w-4" />
                </Link>
              </p>

              <div className="flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/apply-now#free-trial"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-yellow-400 px-7 py-4 font-extrabold text-slate-900 shadow-lg transition free-trial-cta free-trial-cta-blue trial-cta-no-hover"
                >
                  Book a Free 2-Week Trial
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  to="/apply-now#apply"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white px-7 py-4 font-extrabold text-white transition hover:bg-white hover:text-blue-700 apply-2027-28-cta"
                >
                  Apply for 2027-28
                </Link>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="overflow-hidden rounded-3xl border-4 border-white/20 shadow-2xl">
                <img
                  src="/assets/images/boy-tablet.jpg"
                  alt="Boy joining an online class from home on a laptop"
                  loading="lazy"
                  className="h-64 w-full object-cover md:h-80"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ResourcesDownloads;