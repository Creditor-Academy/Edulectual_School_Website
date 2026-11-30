import React, { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  Globe,
  Monitor,
  Clock,
  CheckCircle2,
  Users,
  MessageCircle,
  RefreshCw,
  Star,
  Award,
  IndianRupee,
  ChevronDown,
} from "lucide-react";

// Lazy-loaded FAQ section
const FAQSection = lazy(() => import("./FAQSection"));

const SectionFallback = ({ label = "content" }) => (
  <div
    className="flex min-h-[220px] items-center justify-center"
    aria-label={`Loading ${label}`}
  >
    <div className="flex flex-col items-center gap-3">
      <div className="h-9 w-9 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
      <p className="text-sm font-semibold text-slate-500">
        Loading {label}...
      </p>
    </div>
  </div>
);

const LazySection = ({ children, label }) => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px", threshold: 0.05 }
    );

    observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef}>
      {visible ? (
        <Suspense fallback={<SectionFallback label={label} />}>
          {children}
        </Suspense>
      ) : (
        <div className="min-h-[250px]" />
      )}
    </div>
  );
};

const pathways = [
  {
    id: "british",
    type: "BRITISH · PEARSON EDEXCEL",
    title: "The Pearson Edexcel British pathway",
    image: "/images/path-british.jpg",
    imageAlt: "Girl waving to her teacher during an online class on a laptop",
    color: "blue",
    description:
      "Our British pathway follows Pearson Edexcel programmes from Primary and Lower Secondary through to International GCSE and International A Level. Pearson is one of the UK's largest awarding organisations, and its international qualifications are taken by students around the world.",
    stages: [
      {
        grade: "Grades 1–8",
        description:
          "Primary (Grades 1–5) and Lower Secondary (Grades 6–8): broad foundations in English, maths, science and more.",
      },
      {
        grade: "Grades 9–10",
        description:
          "International GCSE: subject-based qualifications taken at the end of Grade 10.",
      },
      {
        grade: "Grades 11–12",
        description:
          "International A Level: in-depth study of three or four subjects for university entry.",
      },
    ],
    note: "Exams are sat at a Pearson-approved exam centre, and entry fees are paid separately to the centre.",
    links: [
      {
        label: "International GCSE online",
        to: "/edexcel-international-gcse",
      },
      {
        label: "International A Level online",
        to: "/edexcel-international-advanced-level",
      },
    ],
  },
  {
    id: "indian",
    type: "INDIAN · NIOS",
    title: "The Indian curriculum pathway (NIOS)",
    image: "/images/path-indian.jpg",
    imageAlt: "Teenage student smiling while writing in a notebook",
    color: "orange",
    description:
      "Our Indian pathway teaches an Indian curriculum online and prepares students for examinations with the National Institute of Open Schooling (NIOS), the open schooling board of the Government of India. NIOS Secondary (Class 10) and Senior Secondary (Class 12) certificates are national-level school qualifications.",
    stages: [
      {
        grade: "Early years–Grade 8",
        description:
          "Early years, primary and middle grades taught to an Indian curriculum.",
      },
      {
        grade: "Grade 10",
        description: "NIOS Secondary.",
      },
      {
        grade: "Grade 12",
        description: "NIOS Senior Secondary.",
      },
    ],
    note: (
      <>
        Exams are held at NIOS study centres and exam centres.{" "}
        <span className="font-semibold text-orange-700">
          [PLACEHOLDER: confirm how NIOS exam registration and fees are
          handled.]
        </span>
      </>
    ),
    links: [
      {
        label: "NIOS online senior school",
        to: "/senior-school",
      },
      {
        label: "Fees for each pathway",
        to: "/fees",
      },
    ],
  },
];

const comparisonRows = [
  {
    label: "Best for",
    british: "International moves and study abroad",
    indian:
      "Families who plan to stay in or return to the Indian system",
  },
  {
    label: "Final qualification",
    british: "International GCSE and International A Level",
    indian: "NIOS Class 10 and Class 12",
  },
  {
    label: "Fees",
    british: "From ₹1,02,000 a year in India · USD 2,200 international",
    indian: "From ₹71,000 a year in India",
  },
];

const gradeStages = [
  {
    number: "01",
    title: "Early Years",
    grades: "Nursery & Kindergarten",
    image: "/images/stage-early.jpg",
    alt: "Young child learning letters in an online class at home",
    content: [
      {
        type: "both",
        title: "Both pathways",
        text: "Short, playful sessions that build language, number sense and confidence.",
      },
    ],
  },
  {
    number: "02",
    title: "Primary",
    grades: "Grades 1–5",
    image: "/images/stage-primary.jpg",
    alt: "Primary student watching a lesson on a laptop",
    content: [
      {
        type: "british",
        title: "British",
        text: "Edexcel Primary",
      },
      {
        type: "indian",
        title: "Indian",
        text: "Indian curriculum primary",
      },
    ],
  },
  {
    number: "03",
    title: "Lower Secondary / Middle",
    grades: "Grades 6–8",
    image: "/images/stage-lower.jpg",
    alt: "Middle-school student learning on a tablet",
    content: [
      {
        type: "british",
        title: "British",
        text: "Edexcel Lower Secondary",
      },
      {
        type: "indian",
        title: "Indian",
        text: "Indian curriculum middle grades",
      },
    ],
  },
  {
    number: "04",
    title: "Grades 9–10",
    grades: "Exam years",
    image: "/images/stage-igcse.jpg",
    alt: "Grade 10 student studying with a laptop and headphones",
    content: [
      {
        type: "british",
        title: "British",
        text: "International GCSE",
      },
      {
        type: "indian",
        title: "Indian",
        text: "NIOS Secondary (Class 10)",
      },
    ],
  },
  {
    number: "05",
    title: "Grades 11–12",
    grades: "Exam years",
    image: "/images/stage-alevel.jpg",
    alt: "Senior student studying online on a laptop",
    content: [
      {
        type: "british",
        title: "British",
        text: "International A Level",
      },
      {
        type: "indian",
        title: "Indian",
        text: "NIOS Senior Secondary (Class 12)",
      },
    ],
  },
];

const benefits = [
  {
    icon: BookOpen,
    title: "Two recognised pathways in one school",
    description:
      "You can stay with one school from Nursery to Grade 12.",
    color: "bg-blue-600",
  },
  {
    icon: Globe,
    title: "The same curriculum in every country",
    description:
      "If your family relocates, school continues as before.",
    color: "bg-teal-600",
  },
  {
    icon: Monitor,
    title: "Live teaching, not just videos",
    description:
      "Classes are taught live by teachers, with discussion, group work and feedback.",
    color: "bg-amber-400",
  },
  {
    icon: Clock,
    title: "Timetables for your time zone",
    description:
      "Class batches are arranged by region, so lessons fit your family's day.",
    color: "bg-orange-500",
  },
  {
    icon: Award,
    title: "Clear, published fees",
    description:
      "2027-28 fee ranges and every discount are listed openly, with a 35% cap on combined discounts.",
    color: "bg-indigo-600",
  },
  {
    icon: Star,
    title: "Try before you commit",
    description:
      "Book a free 2-week trial or demo class. The ₹999 / USD 12 registration fee is waived during launch.",
    color: "bg-pink-500",
  },
];

const faqs = [
  {
    question: "Is the curriculum different in the UAE and in India?",
    answer:
      "No. Each pathway follows the same curriculum in every country we serve.",
  },
  {
    question: "Are Edexcel exams included in the fees?",
    answer:
      "No. Pearson Edexcel exam entry fees are paid separately to the exam centre.",
  },
  {
    question: "Which pathway is better for studying abroad?",
    answer:
      "Many families planning university outside India choose the British pathway, but NIOS Senior Secondary is also a recognised qualification. Check the entry requirements of the universities your child is considering.",
  },
];

const pathwayLinks = [
  {
    label: "Edexcel International GCSE online",
    to: "/edexcel-international-gcse",
  },
  {
    label: "Edexcel International A Level online",
    to: "/edexcel-international-advanced-level",
  },
  {
    label: "NIOS online senior school",
    to: "/senior-school",
  },
  {
    label: "Fees for each pathway",
    to: "/fees",
  },
  {
    label: "Book a call with admissions",
    to: "/contact",
  },
];

const PathwayPage = () => {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="w-full overflow-hidden bg-white font-sans text-[#10234F]">
      {/* ANNOUNCEMENT BAR */}
      <div className="bg-[#14215B] px-4 py-3 text-center text-sm font-bold text-white">
        Admissions for 2027-28 are open. Founding families save 25% when they
        enrol by 31 March 2027.{" "}
        <Link
          to="/fees"
          className="ml-1 inline-flex items-center gap-1 font-extrabold text-[#FFD66B] underline underline-offset-4"
        >
          See fees and offers <ArrowUpRight size={14} />
        </Link>
      </div>

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F0FAF7] via-[#F5F8FF] to-[#FFF7F0] pb-24 pt-12 md:pb-32 md:pt-16">
        <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-[#D8F3EA] opacity-70 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 top-20 h-80 w-80 rounded-full bg-[#DDE8FF] opacity-70 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-sm font-semibold text-slate-500"
          >
            <Link to="/" className="transition hover:text-blue-700">
              Home
            </Link>
            <span>›</span>
            <span className="text-[#14215B]">Pathways</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_.92fr]">
            <div>
              <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-extrabold text-blue-700 shadow-sm ring-1 ring-blue-100">
                <Star size={15} className="fill-amber-400 text-amber-400" />
                British vs Indian curriculum
              </span>

              <h1 className="max-w-3xl font-[Fredoka,sans-serif] text-4xl font-bold leading-[1.12] tracking-tight text-[#14215B] sm:text-5xl lg:text-6xl">
                British vs Indian Curriculum Online:{" "}
                <span className="text-[#1764D8]">
                  Choosing Your Pathway
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
                Edulectual K12 Online School teaches two complete pathways.
                Both are taught live online by our teachers, and both follow
                the same curriculum whichever country you live in. The right
                choice depends on where your child is likely to study next and
                which qualification you want at the end of school.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/apply-now#free-trial"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-[#1764D8] px-7 py-4 text-sm font-extrabold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-[#1054BD]"
                >
                  Book a free 2-week trial
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to="/apply-now#apply"
                  className="inline-flex items-center justify-center rounded-full border-2 border-[#14215B] bg-white px-7 py-4 text-sm font-extrabold text-[#14215B] transition hover:bg-[#14215B] hover:text-white"
                >
                  Apply for 2027-28
                </Link>
              </div>

              <div className="mt-8 flex flex-col gap-4 text-sm font-bold text-slate-600 sm:flex-row sm:flex-wrap">
                <span className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-pink-100 text-pink-600">
                    ●
                  </span>
                  Taught live online
                </span>
                <span className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-teal-100 text-teal-700">
                    <CheckCircle2 size={16} />
                  </span>
                  Same curriculum in every country
                </span>
                <span className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                    <IndianRupee size={15} />
                  </span>
                  Registration fee waived at launch
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -inset-5 rounded-[3rem] border-2 border-dashed border-blue-200" />
              <div className="relative overflow-hidden rounded-[2.5rem] bg-white p-3 shadow-2xl shadow-blue-100">
                <img
                  src="/images/hero.jpg"
                  alt="Smiling girl wearing a headset, taking part in a live online class at home"
                  className="h-[350px] w-full rounded-[2rem] object-cover sm:h-[440px]"
                />
              </div>

              <div className="absolute -left-3 top-10 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl sm:-left-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-pink-100 text-pink-600">
                  <span className="h-3 w-3 animate-pulse rounded-full bg-rose-500" />
                </span>
                <span className="text-sm font-extrabold text-[#14215B]">
                  Live online class
                  <small className="mt-1 block font-semibold text-slate-500">
                    Taught by our teachers
                  </small>
                </span>
              </div>

              <div className="absolute -bottom-5 right-0 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl sm:-right-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  <CheckCircle2 size={23} />
                </span>
                <span className="text-sm font-extrabold text-[#14215B]">
                  2 pathways
                  <small className="mt-1 block font-semibold text-slate-500">
                    Edexcel or NIOS
                  </small>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PATHWAY PICKER */}
      <section className="relative z-10 mx-auto -mt-10 max-w-7xl px-5 sm:px-8">
        <div className="grid gap-5 rounded-[2rem] border border-slate-100 bg-white p-6 shadow-xl shadow-slate-200/60 md:grid-cols-[.8fr_1fr_1fr] md:items-center md:p-8">
          <div>
            <h2 className="font-[Fredoka,sans-serif] text-2xl font-bold text-[#14215B]">
              Which pathway fits your family?
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Start with where your child is likely to study next.
            </p>
          </div>

          <a
            href="#british"
            className="group flex items-center gap-4 rounded-2xl border border-blue-100 bg-blue-50/70 p-4 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-lg font-black text-white">
              UK
            </span>
            <span>
              <strong className="block text-sm font-extrabold text-[#14215B]">
                Pearson Edexcel British pathway
              </strong>
              <span className="mt-1 block text-sm leading-5 text-slate-500">
                Suits international moves and study abroad.
              </span>
            </span>
            <ArrowRight
              size={18}
              className="ml-auto shrink-0 text-blue-600 transition group-hover:translate-x-1"
            />
          </a>

          <a
            href="#indian"
            className="group flex items-center gap-4 rounded-2xl border border-orange-100 bg-orange-50/70 p-4 transition hover:-translate-y-1 hover:border-orange-300 hover:shadow-lg"
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-lg font-black text-white">
              IN
            </span>
            <span>
              <strong className="block text-sm font-extrabold text-[#14215B]">
                Indian curriculum pathway (NIOS)
              </strong>
              <span className="mt-1 block text-sm leading-5 text-slate-500">
                Suits families staying in or returning to the Indian system.
              </span>
            </span>
            <ArrowRight
              size={18}
              className="ml-auto shrink-0 text-orange-600 transition group-hover:translate-x-1"
            />
          </a>
        </div>
      </section>

      {/* TWO PATHWAYS */}
      <section id="compare" className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="rounded-full bg-blue-50 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.15em] text-blue-700">
              The two pathways
            </span>
            <h2 className="mt-5 font-[Fredoka,sans-serif] text-3xl font-bold text-[#14215B] sm:text-4xl md:text-5xl">
              Two complete pathways, side by side
            </h2>
            <p className="mt-4 leading-7 text-slate-500">
              Explore how each pathway is structured, what students study and
              which qualifications they can work towards.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {pathways.map((pathway) => (
              <article
                key={pathway.id}
                id={pathway.id}
                className="overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-lg shadow-slate-200/60 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-64 overflow-hidden sm:h-72">
                  <img
                    src={pathway.image}
                    alt={pathway.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 hover:scale-105"
                  />
                  <span
                    className={`absolute bottom-5 left-5 rounded-full px-4 py-2 text-xs font-black tracking-wider text-white ${
                      pathway.color === "blue"
                        ? "bg-blue-600"
                        : "bg-orange-500"
                    }`}
                  >
                    {pathway.type}
                  </span>
                </div>

                <div className="p-6 sm:p-8">
                  <h3 className="font-[Fredoka,sans-serif] text-2xl font-bold text-[#14215B] sm:text-3xl">
                    {pathway.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                    {pathway.description}
                  </p>

                  <div className="mt-7 space-y-5">
                    {pathway.stages.map((stage) => (
                      <div
                        key={stage.grade}
                        className="flex gap-4 border-l-2 border-blue-100 pl-4"
                      >
                        <span
                          className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${
                            pathway.color === "blue"
                              ? "bg-blue-600"
                              : "bg-orange-500"
                          }`}
                        />
                        <div>
                          <h4 className="font-extrabold text-[#14215B]">
                            {stage.grade}
                          </h4>
                          <p className="mt-1 text-sm leading-6 text-slate-500">
                            {stage.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-900">
                    <strong>Exam information: </strong>
                    {pathway.note}
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    {pathway.links.map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        className={`inline-flex items-center gap-2 text-sm font-extrabold transition hover:gap-3 ${
                          pathway.color === "blue"
                            ? "text-blue-700"
                            : "text-orange-700"
                        }`}
                      >
                        {link.label}
                        <ArrowUpRight size={16} />
                      </Link>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* COMPARISON TABLE */}
          <div className="mt-14 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-lg shadow-slate-100">
            <div className="border-b border-slate-100 px-6 py-6 sm:px-8">
              <h3 className="font-[Fredoka,sans-serif] text-2xl font-bold text-[#14215B]">
                At a glance
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] border-collapse text-left">
                <thead>
                  <tr className="bg-[#F5F8FF]">
                    <th className="w-1/4 px-6 py-5 text-sm font-extrabold text-[#14215B]">
                      Comparison
                    </th>
                    <th className="px-6 py-5 text-sm font-extrabold text-blue-700">
                      British · Edexcel
                    </th>
                    <th className="px-6 py-5 text-sm font-extrabold text-orange-700">
                      Indian · NIOS
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr
                      key={row.label}
                      className="border-t border-slate-100"
                    >
                      <th className="px-6 py-5 text-sm font-extrabold text-[#14215B]">
                        {row.label}
                      </th>
                      <td className="px-6 py-5 text-sm leading-6 text-slate-600">
                        {row.british}
                      </td>
                      <td className="px-6 py-5 text-sm leading-6 text-slate-600">
                        {row.indian}
                        {row.label === "Fees" && (
                          <>
                            {" "}
                            ·{" "}
                            <Link
                              to="/fees"
                              className="font-extrabold text-orange-700 underline underline-offset-4"
                            >
                              See all fees
                            </Link>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                  <tr className="border-t border-slate-100 bg-teal-50/70">
                    <th className="px-6 py-5 text-sm font-extrabold text-[#14215B]">
                      Teaching
                    </th>
                    <td
                      colSpan="2"
                      className="px-6 py-5 text-sm font-bold leading-6 text-teal-800"
                    >
                      ✓ Both are taught live online and follow the same
                      curriculum in every market.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* GRADE BY GRADE */}
      <section className="relative overflow-hidden bg-[#F3F7FF] py-20 md:py-28">
        <div className="pointer-events-none absolute -right-28 top-20 h-80 w-80 rounded-full bg-blue-100 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 max-w-2xl">
            <span className="rounded-full bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-[0.15em] text-blue-700">
              Grade by grade
            </span>
            <h2 className="mt-5 font-[Fredoka,sans-serif] text-3xl font-bold text-[#14215B] sm:text-4xl md:text-5xl">
              What your child studies at each stage
            </h2>
            <p className="mt-4 leading-7 text-slate-500">
              Both pathways support learners from their early years through
              their senior school qualifications.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {gradeStages.map((stage, index) => (
              <article
                key={stage.number}
                className="group overflow-hidden rounded-[1.75rem] border border-white bg-white shadow-md shadow-blue-100/70 transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={stage.image}
                    alt={stage.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#1764D8] font-black text-white shadow-lg">
                    {stage.number}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="font-[Fredoka,sans-serif] text-xl font-bold text-[#14215B]">
                    {stage.title}
                  </h3>
                  <p className="mt-1 text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    {stage.grades}
                  </p>

                  <div className="mt-5 space-y-3">
                    {stage.content.map((item) => (
                      <div
                        key={`${item.type}-${item.title}`}
                        className={`rounded-xl p-3 text-xs leading-5 ${
                          item.type === "british"
                            ? "bg-blue-50 text-blue-900"
                            : item.type === "indian"
                              ? "bg-orange-50 text-orange-900"
                              : "bg-teal-50 text-teal-900"
                        }`}
                      >
                        <strong className="mb-1 block">{item.title}</strong>
                        {item.text}
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* SWITCHING PATHWAY */}
          <div className="mt-12 grid gap-6 rounded-[2rem] bg-[#14215B] p-7 text-white shadow-xl shadow-blue-200 md:grid-cols-[auto_1fr] md:items-center md:p-10">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">
              <RefreshCw size={32} />
            </div>

            <div>
              <h3 className="font-[Fredoka,sans-serif] text-2xl font-bold sm:text-3xl">
                Can my child switch later?
              </h3>
              <p className="mt-3 max-w-4xl text-sm leading-7 text-blue-100">
                Switching is easiest at the natural break points. Talk to our
                admissions team before you move so we can plan any bridging
                work.{" "}
                <span className="font-bold text-amber-300">
                  [PLACEHOLDER: confirm switching policy.]
                </span>
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                {["After Grade 5", "After Grade 8", "After Grade 10"].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-bold"
                    >
                      {item}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE ONLINE CLASSES */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -left-5 -top-5 h-40 w-40 rounded-full bg-[#DDF4EC]" />
            <div className="relative overflow-hidden rounded-[2rem] border-8 border-white shadow-2xl shadow-blue-100">
              <img
                src="/images/live-teacher.jpg"
                alt="Student taking part in a live online lesson with classmates on screen"
                loading="lazy"
                className="h-[350px] w-full object-cover sm:h-[420px]"
              />
              <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-rose-600 px-4 py-2 text-xs font-black tracking-wider text-white">
                <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                LIVE CLASS
              </span>
            </div>

            <div className="absolute -bottom-8 -right-2 w-40 overflow-hidden rounded-2xl border-4 border-white shadow-xl sm:-right-8 sm:w-52">
              <img
                src="/images/live-student.jpg"
                alt="Student taking notes while a teacher speaks on screen"
                loading="lazy"
                className="h-44 w-full object-cover sm:h-52"
              />
            </div>
          </div>

          <div className="pt-5 lg:pt-0">
            <span className="rounded-full bg-teal-50 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.15em] text-teal-700">
              How online school works
            </span>

            <h2 className="mt-5 font-[Fredoka,sans-serif] text-3xl font-bold leading-tight text-[#14215B] sm:text-4xl md:text-5xl">
              Live classes with a timetable
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Classes are taught live by our teachers on the Edulectual K12
              learning platform. Your child joins at set times, takes part in
              discussion, answers questions and works with classmates in
              small groups. Timetables are arranged by region so lessons fall
              at sensible times in India, the Gulf, the UK, North America and
              Australia.{" "}
              <span className="font-bold text-orange-700">
                [PLACEHOLDER: confirm daily hours per stage.]
              </span>
            </p>

            <div className="mt-7 space-y-5">
              {[
                {
                  color: "bg-blue-600",
                  text: "Live teaching, not just videos: discussion, group work and feedback.",
                },
                {
                  color: "bg-teal-600",
                  text: "Work is submitted on the platform and teachers return feedback.",
                },
                {
                  color: "bg-orange-500",
                  text: "Younger children need a parent or carer nearby for part of the day.",
                },
              ].map((item) => (
                <div key={item.text} className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white ${item.color}`}
                  >
                    <CheckCircle2 size={17} />
                  </span>
                  <p className="text-sm font-semibold leading-6 text-slate-600">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <Link
              to="/how-it-works"
              className="mt-8 inline-flex items-center gap-3 rounded-full border-2 border-[#14215B] px-7 py-4 text-sm font-extrabold text-[#14215B] transition hover:bg-[#14215B] hover:text-white"
            >
              How online school works
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY EDULECTUAL */}
      <section className="bg-[#FFF9F1] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="rounded-full bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-[0.15em] text-orange-700">
              Why Edulectual K12
            </span>
            <h2 className="mt-5 font-[Fredoka,sans-serif] text-3xl font-bold text-[#14215B] sm:text-4xl md:text-5xl">
              Whichever pathway you choose
            </h2>
            <p className="mt-4 leading-7 text-slate-500">
              A consistent online learning experience with teaching,
              guidance and support across both pathways.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <article
                  key={benefit.title}
                  className="rounded-[1.75rem] border border-white bg-white p-7 shadow-md shadow-orange-100/60 transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg ${benefit.color}`}
                  >
                    <Icon size={27} />
                  </div>
                  <h3 className="mt-6 font-[Fredoka,sans-serif] text-xl font-bold text-[#14215B]">
                    {benefit.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {benefit.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#F3F7FF] py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <span className="rounded-full bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-[0.15em] text-blue-700">
              Frequently asked questions
            </span>
            <h2 className="mt-5 font-[Fredoka,sans-serif] text-3xl font-bold text-[#14215B] sm:text-4xl">
              Still deciding?
            </h2>
            <p className="mt-4 leading-7 text-slate-500">
              Explore more information about our qualifications, pathways
              and fees.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              {pathwayLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="rounded-full border border-blue-100 bg-white px-4 py-3 text-xs font-bold text-blue-700 transition hover:border-blue-500 hover:bg-blue-50"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenFaq(openFaq === index ? -1 : index)
                  }
                  aria-expanded={openFaq === index}
                  className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left"
                >
                  <span className="font-extrabold text-[#14215B]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-blue-600 transition-transform ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openFaq === index && (
                  <div className="px-6 pb-6">
                    <p className="border-t border-slate-100 pt-4 text-sm leading-7 text-slate-600">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OPTIONAL EXISTING FAQ COMPONENT */}
      <LazySection label="additional frequently asked questions">
        <FAQSection />
      </LazySection>

      {/* ADMISSIONS CTA */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="relative grid overflow-hidden rounded-[2.5rem] bg-[#14215B] shadow-2xl shadow-blue-200 lg:grid-cols-[1.2fr_.8fr]">
            <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

            <div className="relative z-10 px-7 py-12 sm:px-12 sm:py-16">
              <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-blue-100">
                Admissions open
              </span>

              <h2 className="mt-6 font-[Fredoka,sans-serif] text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
                Admissions for 2027-28 are open
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
                Try a free 2-week trial class with our teachers, then apply
                when you are ready. The ₹999 / USD 12 registration fee is
                waived during our launch.
              </p>

              <p className="mt-6 text-sm font-semibold leading-7 text-white">
                Annual fees from{" "}
                <span className="text-xl font-black text-[#FFD66B]">
                  ₹71,000
                </span>{" "}
                (India) /{" "}
                <span className="text-xl font-black text-[#FFD66B]">
                  USD 2,200
                </span>{" "}
                (international families)
              </p>

              <Link
                to="/fees"
                className="mt-2 inline-flex items-center gap-2 text-sm font-extrabold text-[#FFD66B] underline underline-offset-4 transition hover:text-white"
              >
                See full fees
                <ArrowRight size={16} />
              </Link>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/apply-now#free-trial"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1764D8] px-7 py-4 text-sm font-extrabold text-white shadow-lg transition hover:bg-blue-500"
                >
                  Book a free 2-week trial
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to="/apply-now#apply"
                  className="inline-flex items-center justify-center rounded-full bg-white px-7 py-4 text-sm font-extrabold text-[#14215B] transition hover:bg-[#FFD66B]"
                >
                  Apply for 2027-28
                </Link>
              </div>
            </div>

            <div className="relative min-h-[280px] lg:min-h-full">
              <img
                src="/images/cta.jpg"
                alt="Boy joining an online class from home on a laptop"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#14215B]/40 to-transparent lg:bg-gradient-to-l lg:from-transparent lg:to-[#14215B]/20" />
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT STRIP */}
      <section className="border-t border-slate-100 bg-[#F8FAFF] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 text-center sm:px-8 md:flex-row md:text-left">
          <div>
            <h3 className="font-[Fredoka,sans-serif] text-xl font-bold text-[#14215B]">
              Need help choosing a pathway?
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Speak with our admissions team about your child's learning
              plans.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#14215B] px-6 py-3 text-sm font-extrabold text-white transition hover:bg-blue-700"
          >
            <MessageCircle size={17} />
            Contact admissions
          </Link>
        </div>
      </section>
    </main>
  );
};

export default React.memo(PathwayPage);