import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronDown,
  Globe,
  BookOpen,
  GraduationCap,
  Monitor,
  Users,
  Clock,
  CheckCircle2,
  Sparkles,
  Laptop,
} from "lucide-react";

const Home = () => {
  const [openFaq, setOpenFaq] = useState(0);

  // ================= DATA =================

  const faqs = [
    {
      question: "Is Edulectual K12 a fully online school?",
      answer:
        "Yes. All teaching happens online, so your child learns from home with qualified teachers in live online classes. There is no campus to attend.",
    },
    {
      question: "Which curricula do you offer?",
      answer:
        "We offer two pathways: the Pearson Edexcel British pathway, covering Primary, Lower Secondary, International GCSE and International A Level, and the Indian curriculum pathway with NIOS examinations.",
    },
    {
      question: "Which grades can join?",
      answer:
        "Our programmes cover Nursery to Grade 12. Admission availability depends on the programme and academic year. [PLACEHOLDER: confirm which grades are open for 2027-28 admission.]",
    },
    {
      question: "Which countries do you serve?",
      answer:
        "Families can join from India, UAE, Qatar, Oman, Kuwait, Bahrain, UK, Australia, US and Canada. Students follow their chosen curriculum regardless of location.",
    },
    {
      question: "Can we try a class before enrolling?",
      answer:
        "Yes. Families can book a free 2-week trial or demo class to experience our online teaching. The ₹999 / USD 12 registration fee is waived during our launch.",
    },
    {
      question: "How do online classes work?",
      answer:
        "Students attend live online classes with teachers, follow a structured timetable and complete guided learning activities. Parents can stay connected with their child's progress.",
    },
  ];

  const countries = [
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
  ];

  const stages = [
    {
      number: "01",
      title: "Early Years",
      grades: "Nursery & Kindergarten",
      image: "/images/stage-early.jpg",
      alt: "Young child learning letters in an online class at home",
      details: [
        {
          label: "Both pathways",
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
      details: [
        { label: "British", text: "Edexcel Primary" },
        { label: "Indian", text: "Indian curriculum primary" },
      ],
    },
    {
      number: "03",
      title: "Lower Secondary / Middle",
      grades: "Grades 6–8",
      image: "/images/stage-lower.jpg",
      alt: "Middle-school student learning on a tablet",
      details: [
        { label: "British", text: "Edexcel Lower Secondary" },
        { label: "Indian", text: "Indian curriculum middle grades" },
      ],
    },
    {
      number: "04",
      title: "Grades 9–10",
      grades: "Exam years",
      image: "/images/stage-igcse.jpg",
      alt: "Grade 10 student studying with a laptop and headphones",
      details: [
        { label: "British", text: "International GCSE" },
        { label: "Indian", text: "NIOS Secondary (Class 10)" },
      ],
    },
    {
      number: "05",
      title: "Grades 11–12",
      grades: "Exam years",
      image: "/images/stage-alevel.jpg",
      alt: "Senior student studying online on a laptop",
      details: [
        { label: "British", text: "International A Level" },
        { label: "Indian", text: "NIOS Senior Secondary (Class 12)" },
      ],
    },
  ];

  const feeRows = [
    { grade: "Nursery – Grade 5", inr: "₹71,000", usd: "$2,200" },
    { grade: "Grades 6 – 8", inr: "₹83,000", usd: "$3,000" },
    { grade: "Grades 9 – 10", inr: "₹87,000", usd: "$3,500" },
    { grade: "Grades 11 – 12", inr: "₹92,000", usd: "$4,000" },
  ];

  const benefits = [
    {
      icon: Globe,
      title: "Learn from anywhere",
      text: "The school moves with you, so a relocation or a long trip does not mean changing schools.",
    },
    {
      icon: BookOpen,
      title: "One consistent curriculum",
      text: "Whether you live in Dubai, Delhi or Toronto, your child follows the same programme and standards.",
    },
    {
      icon: Users,
      title: "Small online classes",
      text: "[PLACEHOLDER: confirm maximum class size per batch]",
    },
    {
      icon: Clock,
      title: "Flexible time zones",
      text: "Structured timetables designed around the regions in which our families live.",
      link: "/batch-timings",
      linkText: "View class timings",
    },
    {
      icon: GraduationCap,
      title: "Parent involvement",
      text: "Regular progress updates and parent–teacher meetings online. [PLACEHOLDER: confirm reporting frequency]",
    },
    {
      icon: Monitor,
      title: "Live online teaching",
      text: "Learn directly from teachers through structured lessons and guided academic activities.",
    },
  ];

  // ================= FUNCTIONS =================

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? -1 : index);
  };

  // ================= MAIN =================

  return (
    <main className="g-home overflow-hidden bg-white text-slate-800">

      {/* ================= ANNOUNCEMENT BAR ================= */}

      <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-teal-700 text-white text-[11px] sm:text-xs py-2 px-4 text-center">
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <span>
            Admissions for 2027–28 are open. Founding families save 25% when they enrol by 31 March 2027.
          </span>
          <Link
            to="/fees"
            className="font-extrabold text-yellow-300 underline underline-offset-2 hover:text-white"
          >
            See fees and offers →
          </Link>
        </div>
      </div>

      {/* ================= HERO ================= */}

      <section className="relative bg-gradient-to-br from-[#eef3ff] via-[#f8f1ff] to-[#fff2e8] pt-10 md:pt-14 pb-24 lg:pb-28 overflow-hidden">

        {/* DECORATIVE SHAPES */}

        <div className="absolute -top-24 -right-28 w-[380px] h-[380px] bg-[#ffe9c8] rounded-full opacity-90" />
        <div className="absolute -bottom-16 -left-20 w-64 h-64 bg-[#ccefe9] rounded-full opacity-80" />

        {/* DOT PATTERN */}

        <div
          className="absolute top-10 left-[48%] w-28 h-28 opacity-30"
          style={{
            backgroundImage: "radial-gradient(#94a3b8 1.5px, transparent 1.5px)",
            backgroundSize: "12px 12px",
          }}
        />

        <div className="max-w-[1200px] mx-auto px-5 lg:px-10 relative z-10">

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">

            {/* HERO TEXT */}

            <div className="max-w-xl">

              <div className="inline-flex items-center gap-2 bg-white/90 rounded-full px-3.5 py-1.5 text-[10px] tracking-[0.08em] font-extrabold uppercase text-teal-700 mb-5 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-teal-500" />
                Admissions open for 2027–28
              </div>

              <h1 className="text-[#172554] text-4xl sm:text-5xl lg:text-[48px] leading-[1.15] font-extrabold tracking-tight">
                Online School for Nursery to Grade 12, Wherever You Live
              </h1>

              <p className="text-[14px] leading-[1.85] text-slate-600 mt-5">
                Edulectual K12 Online School is a fully online school for children from Nursery to Grade 12. Your child learns from home with qualified teachers in live online classes, follows one clear curriculum and works towards recognised qualifications. Admissions are now open for the 2027–28 academic year.
              </p>

              <p className="text-[13px] leading-[1.85] text-slate-600 mt-3">
                We offer two pathways, and each one follows the same curriculum in every country we serve. The Pearson Edexcel British pathway runs from Primary through Lower Secondary to International GCSE and International A Level. The Indian curriculum pathway prepares students for NIOS (National Institute of Open Schooling) examinations. Families can join from India, the UAE, Qatar, Oman, Kuwait, Bahrain, the UK, Australia, the US and Canada.
              </p>

              {/* HERO CTA */}

              <div className="flex flex-wrap gap-3 mt-6">

                <Link
                  to="/apply-now#free-trial"
                  className="inline-flex items-center gap-2 bg-[#ffc928] text-[#172554] px-5 py-3 rounded-full font-extrabold text-sm shadow-[0_4px_0_#d9a500] hover:-translate-y-0.5 transition"
                >
                  Book a free 2-week trial
                  <ArrowRight size={15} />
                </Link>

                <Link
                  to="/apply-now#apply"
                  className="inline-flex items-center justify-center px-5 py-3 rounded-full border-[1.5px] border-blue-600 bg-white text-blue-700 font-extrabold text-sm hover:bg-blue-50 transition"
                >
                  Apply for 2027-28
                </Link>

              </div>

              {/* COUNTRIES */}

              <div className="flex flex-wrap gap-2 mt-5">

                {countries.map((country) => (
                  <span
                    key={country}
                    className="bg-white/95 border border-white rounded-full px-3 py-1.5 text-[11px] font-bold text-slate-700 shadow-sm"
                  >
                    {country}
                  </span>
                ))}

              </div>

            </div>

            {/* HERO IMAGE */}

            <div className="relative max-w-[520px] mx-auto w-full lg:ml-auto mt-5 lg:mt-0">

              {/* IMAGE RING */}

              <div className="relative w-full max-w-[460px] mx-auto aspect-square">

                <div className="absolute inset-0 rounded-full p-[10px] bg-gradient-to-br from-[#0878a8] via-[#236fa5] to-[#91c84c] shadow-lg">

                  <div className="w-full h-full rounded-full p-[6px] bg-white">

                    <div className="w-full h-full rounded-full overflow-hidden">
                      <img
                        src="/images/home-hero.jpg"
                        alt="Girl with headphones learning on a laptop in a colourful room"
                        className="w-full h-full object-cover"
                      />
                    </div>

                  </div>

                </div>

              </div>

              {/* FLOATING CLASS BADGE */}

              <div className="absolute left-0 sm:left-[-15px] top-[15%] bg-white rounded-2xl shadow-xl p-3 flex items-center gap-3 max-w-[205px] z-20">

                <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center shrink-0">
                  <Laptop className="text-rose-500" size={20} />
                </div>

                <div>
                  <div className="font-extrabold text-slate-800 text-xs">
                    Live online classes
                  </div>
                  <div className="text-[10px] text-slate-500">
                    With qualified teachers
                  </div>
                </div>

              </div>

              {/* FLOATING GRADE BADGE */}

              <div className="absolute right-0 sm:right-[-10px] bottom-[15%] bg-white rounded-2xl shadow-xl p-3 flex items-center gap-3 max-w-[210px] z-20">

                <div className="w-10 h-10 rounded-xl bg-yellow-100 flex items-center justify-center shrink-0">
                  <GraduationCap className="text-yellow-600" size={20} />
                </div>

                <div>
                  <div className="font-extrabold text-slate-800 text-xs">
                    Nursery – Grade 12
                  </div>
                  <div className="text-[10px] text-slate-500">
                    Edexcel or NIOS
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>

        {/* WAVE BOTTOM */}

        <div className="absolute bottom-0 left-0 right-0 h-10 bg-white rounded-t-[50%] scale-x-110 translate-y-5" />

      </section>

      {/* ================= PATHWAYS ================= */}

      <section className="py-16 lg:py-24 bg-white">

        <div className="max-w-[1200px] mx-auto px-5 lg:px-10">

          <div className="max-w-3xl mx-auto text-center">

            <span className="inline-block bg-[#dff5f0] text-teal-700 text-[10px] font-extrabold uppercase tracking-[0.12em] px-4 py-2 rounded-full">
              Two pathways
            </span>

            <h2 className="text-[#172554] text-3xl lg:text-4xl font-extrabold mt-4">
              Two pathways, one standard of learning
            </h2>

            <p className="text-slate-600 leading-7 mt-5">
              Choose the curriculum that best fits your child's academic goals, future plans and learning needs.
            </p>

          </div>

          <div className="grid lg:grid-cols-2 gap-8 mt-14">

            {/* BRITISH PATHWAY */}

            <article className="group bg-white border border-slate-200 rounded-[2rem] overflow-hidden hover:shadow-2xl hover:shadow-blue-100 transition duration-300">

              <div className="relative h-72 overflow-hidden">

                <img
                  src="/images/path-british.jpg"
                  alt="Girl waving to her teacher during an online class"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  loading="lazy"
                />

                <div className="absolute top-5 left-5 bg-white/95 backdrop-blur px-4 py-2 rounded-full text-xs font-bold text-blue-700">
                  BRITISH · PEARSON EDEXCEL
                </div>

              </div>

              <div className="p-7 lg:p-9">

                <h3 className="text-2xl font-extrabold text-slate-900">
                  Pearson Edexcel British pathway
                </h3>

                <p className="text-slate-600 leading-7 mt-4">
                  A British-style education that leads to Pearson Edexcel International GCSEs in Grades 9–10 and International A Levels in Grades 11–12. It suits families who move between countries, who are planning for universities in the UK or abroad, or who simply prefer a British curriculum. Exam entries are made through Pearson-approved exam centres.
                </p>

                <div className="grid sm:grid-cols-2 gap-3 mt-6">
                  {[
                    "British curriculum structure",
                    "International GCSE",
                    "International A Levels",
                    "Live online teaching",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 bg-blue-50 rounded-xl p-3 text-sm font-medium text-slate-700">
                      <CheckCircle2 size={17} className="text-blue-600 shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mt-6">
                  <Link to="/british-primary" className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold hover:bg-blue-50 hover:text-blue-600 transition">
                    British Primary
                  </Link>
                  <Link to="/british-upper-secondary" className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold hover:bg-blue-50 hover:text-blue-600 transition">
                    IGCSE
                  </Link>
                  <Link to="/british-advanced-levels" className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold hover:bg-blue-50 hover:text-blue-600 transition">
                    A Levels
                  </Link>
                </div>

                <Link to="/pathway" className="inline-flex items-center gap-2 mt-8 text-blue-600 font-bold hover:gap-3 transition-all">
                  Explore British pathway
                  <ArrowRight size={18} />
                </Link>

              </div>

            </article>

            {/* INDIAN PATHWAY */}

            <article className="group bg-white border border-slate-200 rounded-[2rem] overflow-hidden hover:shadow-2xl hover:shadow-orange-100 transition duration-300">

              <div className="relative h-72 overflow-hidden">

                <img
                  src="/images/path-indian.jpg"
                  alt="Teenage student smiling while writing in a notebook"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  loading="lazy"
                  style={{ objectPosition: "50% 30%" }}
                />

                <div className="absolute top-5 left-5 bg-white/95 backdrop-blur px-4 py-2 rounded-full text-xs font-bold text-orange-700">
                  INDIAN · NIOS
                </div>

              </div>

              <div className="p-7 lg:p-9">

                <h3 className="text-2xl font-extrabold text-slate-900">
                  Indian curriculum pathway (NIOS)
                </h3>

                <p className="text-slate-600 leading-7 mt-4">
                  An Indian curriculum taught online, with Secondary (Class 10) and Senior Secondary (Class 12) examinations through NIOS, the national open schooling board set up by the Government of India. It suits families who want an Indian qualification with the flexibility of learning from home, in India or overseas.
                </p>

                <div className="grid sm:grid-cols-2 gap-3 mt-6">
                  {[
                    "Indian curriculum learning",
                    "NIOS Secondary",
                    "NIOS Senior Secondary",
                    "Live online teaching",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 bg-orange-50 rounded-xl p-3 text-sm font-medium text-slate-700">
                      <CheckCircle2 size={17} className="text-orange-600 shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mt-6">
                  <Link to="/primary" className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold hover:bg-orange-50 hover:text-orange-600 transition">
                    Indian Primary
                  </Link>
                  <Link to="/middle" className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold hover:bg-orange-50 hover:text-orange-600 transition">
                    Middle School
                  </Link>
                  <Link to="/senior-school" className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold hover:bg-orange-50 hover:text-orange-600 transition">
                    NIOS Senior School
                  </Link>
                </div>

                <Link to="/ncf-india" className="inline-flex items-center gap-2 mt-8 text-orange-600 font-bold hover:gap-3 transition-all">
                  Explore Indian pathway
                  <ArrowRight size={18} />
                </Link>

              </div>

            </article>

          </div>

          <div className="mt-10 text-center">
            <Link
              to="/pathway"
              className="inline-flex items-center gap-3 px-6 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition"
            >
              Compare both pathways
              <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </section>

      {/* ================= BENEFITS ================= */}

      <section className="py-20 lg:py-28 bg-[#f5f8fc]">

        <div className="max-w-[1200px] mx-auto px-5 lg:px-10">

          <div className="max-w-3xl mb-14">

            <span className="text-blue-600 text-sm font-bold uppercase tracking-[0.15em]">
              Why Edulectual
            </span>

            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mt-4">
              A flexible school, built around real life.
            </h2>

            <p className="text-slate-600 leading-7 mt-5">
              Flexible learning, structured teaching and a connected learning environment designed around your child's educational journey.
            </p>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <article
                  key={benefit.title}
                  className="bg-white p-7 lg:p-8 rounded-[1.75rem] border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition duration-300"
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                    index % 3 === 0
                      ? "bg-blue-100 text-blue-600"
                      : index % 3 === 1
                        ? "bg-yellow-100 text-yellow-600"
                        : "bg-emerald-100 text-emerald-600"
                  }`}>
                    <Icon size={26} />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900">
                    {benefit.title}
                  </h3>

                  <p className="text-slate-600 leading-7 mt-3">
                    {benefit.text}
                  </p>

                  {benefit.link && (
                    <Link to={benefit.link} className="inline-flex items-center gap-2 text-blue-600 font-bold mt-5">
                      {benefit.linkText}
                      <ArrowRight size={16} />
                    </Link>
                  )}
                </article>
              );
            })}

          </div>

        </div>
      </section>

      {/* ================= LEARNING STAGES ================= */}

      <section className="py-20 lg:py-28 bg-white">

        <div className="max-w-[1200px] mx-auto px-5 lg:px-10">

          <div className="max-w-3xl">

            <span className="text-blue-600 text-sm font-bold uppercase tracking-[0.15em]">
              Grade by grade
            </span>

            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mt-4">
              Growing through every stage of learning.
            </h2>

            <p className="text-slate-600 leading-7 mt-5">
              Early Years (Nursery and Kindergarten) builds language, number sense and confidence through short, playful sessions. Primary (Grades 1–5) develops strong reading, writing and maths. Lower Secondary or Middle School (Grades 6–8) broadens into science, humanities, languages and computing. In Grades 9–12, students prepare for International GCSE and A Level, or for NIOS Secondary and Senior Secondary exams.
            </p>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5 mt-12">

            {stages.map((stage) => (
              <article
                key={stage.number}
                className="group rounded-3xl border border-slate-200 bg-white overflow-hidden hover:shadow-xl transition duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={stage.image}
                    alt={stage.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />

                  <div className="absolute top-4 left-4 bg-white rounded-xl px-3 py-2 text-sm font-extrabold text-blue-600 shadow-sm">
                    {stage.number}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-extrabold text-slate-900">
                    {stage.title}
                  </h3>

                  <div className="text-sm font-semibold text-blue-600 mt-2">
                    {stage.grades}
                  </div>

                  <div className="mt-5 space-y-3">
                    {stage.details.map((detail, index) => (
                      <div key={`${stage.number}-${index}`} className="text-sm text-slate-600 border-l-2 border-slate-200 pl-3">
                        <span className="block font-bold text-slate-800 mb-1">
                          {detail.label}
                        </span>
                        {detail.text}
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}

          </div>

          <div className="text-center mt-10">
            <Link
              to="/programmes"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-4 rounded-2xl font-bold hover:bg-blue-700 transition"
            >
              Explore all programmes
              <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </section>

      {/* ================= FEES ================= */}

      <section className="py-20 lg:py-28 bg-[#f7f9fc]">

        <div className="max-w-[1200px] mx-auto px-5 lg:px-10">

          <div className="grid lg:grid-cols-2 gap-12 items-center">

            <div>

              <span className="text-blue-600 text-sm font-bold uppercase tracking-[0.15em]">
                Fees in ₹ and $
              </span>

              <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mt-4">
                A clear starting point for your child's education.
              </h2>

              <p className="text-slate-600 leading-7 mt-5">
                Annual tuition depends on your child's grade, pathway and country. Fees start from <span className="font-bold text-slate-900">₹71,000</span> a year in India and <span className="font-bold text-slate-900">USD 2,200</span> a year for international families; see the fees page for every stage. Founding families who enrol by 31 March 2027 receive 25% off year-one tuition with fees locked for three years, and every family can start with a free 2-week trial class. Discounts can be combined up to a maximum of 35%.
              </p>

              <div className="flex flex-wrap gap-3 mt-6">
                <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold">
                  🇮🇳 India: INR ₹
                </div>
                <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold">
                  🌍 International: USD $
                </div>
              </div>

              <Link
                to="/fees"
                className="inline-flex items-center gap-3 mt-8 bg-blue-600 text-white px-6 py-4 rounded-2xl font-bold hover:bg-blue-700 transition"
              >
                See full fees
                <ArrowRight size={18} />
              </Link>

            </div>

            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-xl overflow-hidden">

              <div className="bg-blue-950 text-white p-6">
                <div className="text-sm text-blue-200 font-semibold">
                  ANNUAL TUITION · 2027–28
                </div>
                <h3 className="text-xl font-bold mt-2">
                  Founding families save 25% in year 1
                </h3>
              </div>

              <div className="divide-y divide-slate-100">
                {feeRows.map((row) => (
                  <div key={row.grade} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-5 hover:bg-slate-50 transition">
                    <div className="font-bold text-slate-800">
                      {row.grade}
                    </div>

                    <div className="flex gap-4">
                      <div className="bg-blue-50 rounded-xl px-4 py-3 min-w-[110px]">
                        <div className="text-xs text-blue-600 font-bold">INR</div>
                        <div className="font-extrabold text-slate-900">{row.inr}</div>
                      </div>

                      <div className="bg-emerald-50 rounded-xl px-4 py-3 min-w-[110px]">
                        <div className="text-xs text-emerald-600 font-bold">USD</div>
                        <div className="font-extrabold text-slate-900">{row.usd}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-5 bg-slate-50 text-sm text-slate-500 leading-6">
                INR = Indian pathway in India (Edexcel pathway from ₹1,02,000). USD = international families (UK, US, Canada, Australia). Exam entry fees are paid separately.
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ================= FREE TRIAL ================= */}

      <section className="py-20 lg:py-28 bg-emerald-50">

        <div className="max-w-[1200px] mx-auto px-5 lg:px-10">

          <div className="grid lg:grid-cols-2 gap-12 items-center">

            <div className="relative">
              <div className="absolute inset-4 bg-emerald-200 rounded-[2.5rem] rotate-3" />

              <div className="relative rounded-[2.5rem] overflow-hidden border-[8px] border-white shadow-xl">
                <img
                  src="/images/girls-wave.jpg"
                  alt="Two girls waving to their class on a laptop"
                  loading="lazy"
                  className="w-full h-[400px] object-cover"
                />
              </div>

              <div className="absolute -bottom-5 right-5 bg-white rounded-2xl shadow-xl px-5 py-4 font-bold text-emerald-700 flex items-center gap-3">
                <CheckCircle2 size={22} />
                Free 2-week trial
              </div>
            </div>

            <div>
              <span className="text-emerald-700 text-sm font-bold uppercase tracking-[0.15em]">
                Try it first
              </span>

              <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mt-4">
                Experience a class before making a decision.
              </h2>

              <p className="text-slate-600 leading-7 mt-6">
                The best way to know whether online school suits your child is to try it. Book a free 2-week trial or demo class, meet the teachers and see a real lesson. During our launch, the <span className="font-bold text-slate-900">₹999</span> / <span className="font-bold text-slate-900">USD 12</span> registration fee is waived.
              </p>

              <div className="flex flex-wrap gap-4 mt-8">
                <Link
                  to="/apply-now#free-trial"
                  className="inline-flex items-center gap-3 bg-emerald-600 text-white px-6 py-4 rounded-2xl font-bold hover:bg-emerald-700 transition"
                >
                  Book a free 2-week trial
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to="/how-it-works"
                  className="inline-flex items-center gap-3 border border-slate-200 bg-white px-6 py-4 rounded-2xl font-bold hover:bg-slate-50 transition"
                >
                  How online school works
                </Link>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ================= FAQ ================= */}

      <section className="py-20 lg:py-28">

        <div className="max-w-[1200px] mx-auto px-5 lg:px-10">

          <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-16">

            <div>

              <span className="text-blue-600 text-sm font-bold uppercase tracking-[0.15em]">
                FAQ
              </span>

              <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mt-4">
                Answers to help you get started.
              </h2>

              <p className="text-slate-600 leading-7 mt-5">
                Still deciding? Explore more about our online school, curriculum, fees, admissions and class timings.
              </p>

              <div className="flex flex-col gap-3 mt-8">
                {[
                  { label: "Compare the British and Indian pathways", to: "/pathway" },
                  { label: "Online school fees for 2027–28", to: "/fees" },
                  { label: "How to apply for 2027–28", to: "/apply-now" },
                  { label: "How our online classes work", to: "/how-it-works" },
                  { label: "Class timings by region", to: "/batch-timings" },
                ].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="flex items-center justify-between gap-4 p-4 bg-slate-50 border border-slate-100 rounded-xl text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:border-blue-100 hover:text-blue-600 transition"
                  >
                    {item.label}
                    <ArrowRight size={16} />
                  </Link>
                ))}
              </div>

              <Link to="/faq" className="inline-flex items-center gap-2 mt-8 text-blue-600 font-bold">
                View all FAQs
                <ArrowRight size={18} />
              </Link>

            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={faq.question}
                  className={`border rounded-2xl overflow-hidden transition ${
                    openFaq === index
                      ? "border-blue-200 bg-blue-50/50 shadow-sm"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={openFaq === index}
                    className="w-full flex items-center justify-between gap-5 p-5 lg:p-6 text-left"
                  >
                    <span className="font-bold text-slate-900">
                      {faq.question}
                    </span>

                    <span className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition ${
                      openFaq === index
                        ? "bg-blue-600 text-white rotate-180"
                        : "bg-slate-100 text-slate-500"
                    }`}>
                      <ChevronDown size={18} />
                    </span>
                  </button>

                  {openFaq === index && (
                    <div className="px-5 lg:px-6 pb-6">
                      <p className="text-slate-600 leading-7">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* ================= FINAL CTA ================= */}

      <section className="py-16 lg:py-24">

        <div className="max-w-[1200px] mx-auto px-5 lg:px-10">

          <div className="relative bg-blue-950 rounded-[2.5rem] overflow-hidden">

            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/20 blur-3xl rounded-full" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-yellow-400/10 blur-3xl rounded-full" />

            <div className="grid lg:grid-cols-2 items-center relative z-10">

              <div className="p-8 lg:p-14">

                <span className="inline-flex items-center gap-2 text-yellow-300 text-sm font-bold uppercase tracking-[0.15em]">
                  <Sparkles size={16} />
                  Admissions open 2027–28
                </span>

                <h2 className="text-3xl lg:text-5xl font-extrabold text-white mt-5 leading-tight">
                  Your child's next chapter starts here.
                </h2>

                <p className="text-blue-100 leading-7 mt-6">
                  Try a free 2-week trial class with our teachers, experience online learning and apply when you are ready. The ₹999 / USD 12 registration fee is waived during our launch.
                </p>

                <p className="text-blue-100 mt-5 leading-7">
                  Annual fees from <span className="text-white font-bold">₹71,000</span> (India) / <span className="text-white font-bold">USD 2,200</span> (international families).
                  <Link to="/fees" className="text-yellow-300 font-bold hover:underline">
                    {" "}See full fees →
                  </Link>
                </p>

                <div className="flex flex-wrap gap-4 mt-8">
                  <Link
                    to="/apply-now#free-trial"
                    className="inline-flex items-center gap-3 bg-blue-500 text-white px-6 py-4 rounded-2xl font-bold hover:bg-blue-400 transition"
                  >
                    Book a free trial
                    <ArrowRight size={18} />
                  </Link>

                  <Link
                    to="/apply-now#apply"
                    className="inline-flex items-center gap-3 bg-white text-blue-950 px-6 py-4 rounded-2xl font-bold hover:bg-blue-50 transition"
                  >
                    Apply 2027–28
                  </Link>
                </div>

              </div>

              <div className="h-full min-h-[350px] lg:min-h-[550px]">
                <img
                  src="/images/cta.jpg"
                  alt="Boy joining an online class from home on a laptop"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ================= MOBILE STICKY CTA ================= */}

      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 p-3 flex gap-3 lg:hidden">

        <Link
          to="/apply-now#apply"
          className="flex-1 text-center py-3 rounded-full border border-blue-200 text-blue-700 font-bold text-sm"
        >
          Apply 2027–28
        </Link>

        <Link
          to="/apply-now#free-trial"
          className="flex-1 text-center py-3 rounded-full bg-[#ffc928] text-[#172554] font-bold text-sm"
        >
          Free 2-week trial
        </Link>

      </div>

    </main>
  );
};

export default Home;