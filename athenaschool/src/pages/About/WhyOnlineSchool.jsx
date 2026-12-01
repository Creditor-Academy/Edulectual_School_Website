import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Globe,
  BookOpen,
  Clock,
  Star,
  Laptop,
  Users,
  Lightbulb,
  CheckCircle,
  ShieldCheck,
  GraduationCap,
  ChevronRight,
  Heart,
  Activity,
  Monitor,
} from "lucide-react";

const WhyOnlineSchool = () => {
  /* ================= MAIN BENEFITS ================= */

  const benefits = [
    {
      icon: <Globe size={26} />,
      title: "Learn from anywhere",
      description:
        "School continues through relocations, long visits to family and travel. For expat families in the Gulf or families who move often for work, that continuity can matter a great deal.",
      color: "bg-blue-600",
      card: "bg-blue-50",
    },
    {
      icon: <Laptop size={26} />,
      title: "A pace that fits",
      description:
        "Smaller online groups and digital tools let teachers notice quickly when a child is struggling or ready to move on.",
      color: "bg-indigo-600",
      card: "bg-indigo-50",
    },
    {
      icon: <Clock size={26} />,
      title: "Time back in the day",
      description:
        "No commute means more time for sleep, sport, music, family, personal interests and rest.",
      color: "bg-orange-500",
      card: "bg-orange-50",
    },
    {
      icon: <Star size={26} />,
      title: "A calmer environment",
      description:
        "Some children concentrate better and feel safer learning at home, away from crowded classrooms or bullying.",
      color: "bg-pink-500",
      card: "bg-pink-50",
    },
    {
      icon: <BookOpen size={26} />,
      title: "Access to strong curricula",
      description:
        "Families in smaller towns can reach British or Indian curricula that may not be available locally.",
      color: "bg-emerald-600",
      card: "bg-emerald-50",
    },
  ];

  /* ================= TRADE-OFFS ================= */

  const tradeoffs = [
    "Children need a quiet space and a reliable internet connection.",
    "Younger children need an adult nearby for part of the day.",
    "Friendships and physical activity need planning outside class.",
    "Screen time needs balancing with off-screen activity.",
  ];

  /* ================= COMPARISON ================= */

  const comparison = [
    {
      feature: "Location",
      online: "Learn from home, anywhere",
      traditional: "Fixed campus",
    },
    {
      feature: "Moving countries",
      online: "Same school and curriculum",
      traditional: "Usually a change of school",
    },
    {
      feature: "Daily commute",
      online: "None",
      traditional: "Often 30–90 minutes",
    },
    {
      feature: "Timetable",
      online: "Batches by time zone",
      traditional: "Fixed local hours",
    },
    {
      feature: "Social life",
      online: "Online groups and clubs, plus local activities",
      traditional: "Daily in-person contact",
    },
    {
      feature: "Needs at home",
      online: "Device, internet, quiet space",
      traditional: "Uniform, transport",
    },
  ];

  /* ================= CAMPUS ALTERNATIVES ================= */

  const campusAlternatives = [
    {
      icon: <Star size={26} />,
      title: "Online is our main model, not a backup",
      description:
        "In schools that run both campus and online classes, online students can sometimes receive less attention. Because we are fully online, every teacher, timetable and resource is designed for learning from home first.",
    },
    {
      icon: <Globe size={26} />,
      title: "One school, many countries",
      description:
        "Without a campus, we can serve families in India, the Gulf, the UK, North America and Australia with the same curriculum and the same teachers. A family that moves keeps its school.",
    },
    {
      icon: <Users size={26} />,
      title: "Spending on teaching, not buildings",
      description:
        "Not running a campus lets us put resources into teachers, the learning platform and support, and offer scholarships of up to 50%.",
    },
  ];

  /* ================= WHAT WE DO INSTEAD ================= */

  const onlineAlternatives = [
    "Live group lessons and breakout groups for collaboration.",
    "Online clubs, a learner council and a student podcast.",
    <>
      Learning Garage workshops for hands-on making{" "}
      <span className="text-orange-600 font-semibold">
        [PLACEHOLDER: confirm locations]
      </span>
      .
    </>,
    "Guidance for parents on routines, movement and social time.",
  ];

  /* ================= ONLINE SCHOOL INFO ================= */

  const onlineSchoolInfo = [
    {
      icon: <Users size={26} />,
      title: "Is fully online right for us?",
      description:
        "Fully online school suits most children with the right setup and support. It may be harder for families who cannot provide a quiet space, a device and adult supervision for young children. Our guide on who should register can help, or try a free 2-week trial class.",
      color: "bg-blue-50",
    },
    {
      icon: <Lightbulb size={26} />,
      title: "How children stay active and social",
      description:
        "We build movement breaks into every timetable, set off-screen projects and encourage families to keep local sport, clubs and friendships going. Online clubs and group projects add social time within school.",
      color: "bg-emerald-50",
    },
    {
      icon: <Monitor size={26} />,
      title: "Try a fully online day",
      description:
        "The free 2-week trial class lets your child experience an online school routine before you decide.",
      color: "bg-orange-50",
    },
  ];

  /* ================= FAQs ================= */

  const faqs = [
    {
      question: "Is online school as good as regular school?",
      answer:
        "A well-run online school with live teaching, a clear curriculum and recognised exams can offer a full education. The best way to judge is a trial class.",
    },
    {
      question: "Will my child make friends online?",
      answer:
        "Yes. Group work, clubs and student-led activities help children build friendships, and we encourage families to plan in-person activities too.",
    },
  ];

  /* ================= FOOTER LINKS ================= */

  const footerLinks = {
    Programmes: [
      { label: "Early Years", href: "/early-years" },
      { label: "British Primary", href: "/british-primary" },
      { label: "Indian Primary", href: "/primary" },
      { label: "Middle School", href: "/middle" },
      { label: "IGCSE", href: "/british-upper-secondary" },
      { label: "A Levels", href: "/british-advanced-levels" },
      { label: "NIOS Senior School", href: "/senior-school" },
    ],

    Admissions: [
      { label: "Fees 2027-28", href: "/fees" },
      { label: "How to apply", href: "/apply-now" },
      { label: "Class timings", href: "/batch-timings" },
      { label: "Refer a family", href: "/refer-a-parent" },
      { label: "FAQs", href: "/faq" },
    ],

    School: [
      { label: "About us", href: "/about" },
      { label: "Our leaders", href: "/our-leaders" },
      { label: "Our values", href: "/values-and-ethos" },
      { label: "How it works", href: "/how-it-works" },
      { label: "Special education", href: "/special-education" },
      { label: "Contact", href: "/contact" },
    ],
  };

  return (
    <div className="why-online-school-page min-h-screen bg-white font-sans text-slate-900">

      {/* ================= ANNOUNCEMENT ================= */}

      <div className="bg-blue-950 text-white px-4 py-3 text-center text-sm md:text-base">
        <span className="font-semibold">
          Admissions for 2027-28 are open.
        </span>{" "}
        Founding families save 25% when they enrol by 31 March 2027.
        <Link
          to="/fees"
          className="inline-flex items-center ml-2 font-bold text-blue-200 hover:text-white transition"
        >
          See fees and offers <ArrowRight size={15} className="ml-1" />
        </Link>
      </div>

      {/* ================= HERO ================= */}

      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-sky-100 to-indigo-100 py-16 lg:py-24">

        {/* Decorations */}

        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-300/20 -skew-x-12 translate-x-20" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl -translate-x-32" />
        <div className="absolute top-20 right-10 w-48 h-48 border border-blue-300/40 rounded-full hidden lg:block" />
        <div className="absolute top-28 right-20 w-32 h-32 border border-blue-400/30 rounded-full hidden lg:block" />

        <div className="container mx-auto px-6 relative z-10">

          {/* Breadcrumb */}

          <div className="text-sm text-blue-800 mb-8 flex flex-wrap items-center gap-2">
            <Link to="/" className="hover:underline">
              Home
            </Link>

            <ChevronRight size={14} />

            <span>Online Learning</span>

            <ChevronRight size={14} />

            <span className="font-semibold">
              Why Online School
            </span>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Hero Text */}

            <div className="max-w-3xl">

              <div className="flex items-center gap-3 mb-6">
                <span className="h-px w-12 bg-blue-400" />

                <span className="text-blue-900 font-bold tracking-widest uppercase text-sm">
                  ★ Why Online School
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-blue-950 leading-tight mb-6">
                Benefits of Online School vs Traditional School
              </h1>

              <p className="text-base md:text-lg text-slate-700 leading-relaxed max-w-2xl">
                Online school has moved from emergency measure to a deliberate
                choice for many families. But is it right for your child?
                This guide sets out the real benefits, the trade-offs and the
                questions to ask, so you can decide on your own terms.
              </p>

              {/* CTA Buttons */}

              <div className="flex flex-wrap gap-4 mt-8">

                <Link
                  to="/apply-now#free-trial"
                  className="inline-flex items-center gap-2 bg-blue-950 text-white font-bold px-6 py-4 rounded-xl transition-all shadow-lg shadow-blue-900/20 free-trial-cta trial-cta-no-hover"
                >
                  Book a free 2-week trial
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to="/apply-now#apply"
                  className="inline-flex items-center justify-center border-2 border-blue-950 text-blue-950 hover:bg-blue-950 hover:text-white font-bold px-6 py-4 rounded-xl transition-all apply-2027-28-cta apply-2027-28-cta-blue"
                >
                  Apply for 2027-28
                </Link>

              </div>
            </div>

            {/* Hero Image */}

            <div className="relative max-w-xl mx-auto">

              <div className="absolute inset-0 bg-blue-300 rounded-[2.5rem] rotate-6 opacity-30" />

              <div className="relative bg-white p-3 rounded-[2.5rem] shadow-2xl">
                <div className="overflow-hidden rounded-[2rem]">

                  <img
                    src="/assets/images/girls-wave.jpg"
                    alt="Two girls waving to their class on a laptop"
                    className="w-full h-[300px] md:h-[400px] object-cover"
                  />

                </div>
              </div>

              {/* Floating Card 1 */}

              <div className="absolute -left-3 md:-left-10 bottom-10 bg-white shadow-xl rounded-2xl p-4 flex items-center gap-4">

                <div className="w-12 h-12 rounded-xl bg-pink-100 flex items-center justify-center">
                  <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                </div>

                <div>
                  <p className="font-bold text-blue-950">
                    Live online classes
                  </p>

                  <p className="text-sm text-slate-500">
                    Nursery to Grade 12
                  </p>
                </div>

              </div>

              {/* Floating Card 2 */}

              <div className="absolute -right-3 md:-right-8 top-10 bg-white shadow-xl rounded-2xl p-4 flex items-center gap-4">

                <div className="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center text-yellow-600">
                  <Star size={24} />
                </div>

                <div>
                  <p className="font-bold text-blue-950">
                    Admissions open
                  </p>

                  <p className="text-sm text-slate-500">
                    2027-28
                  </p>
                </div>

              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ================= MAIN BENEFITS ================= */}

      <section className="py-20 bg-sky-50">
        <div className="container mx-auto px-6">

          <div className="text-center mb-14">

            <span className="text-blue-600 uppercase tracking-widest font-bold text-sm">
              Why families choose online school
            </span>

            <h2 className="text-3xl md:text-4xl font-black text-blue-950 mt-3">
              The main benefits
            </h2>

            <div className="w-24 h-1.5 bg-blue-400 mx-auto mt-5 rounded-full" />

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {benefits.map((benefit, index) => (
              <div
                key={benefit.title}
                className={`${benefit.card} rounded-3xl border border-white p-8 shadow-sm hover:-translate-y-2 hover:shadow-xl transition-all duration-300`}
              >

                <div className="flex justify-between items-center mb-6">

                  <span className="text-5xl font-black text-blue-200">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div
                    className={`w-14 h-14 rounded-2xl ${benefit.color} text-white flex items-center justify-center`}
                  >
                    {benefit.icon}
                  </div>

                </div>

                <h3 className="text-xl font-black text-blue-950 mb-4">
                  {benefit.title}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed">
                  {benefit.description}
                </p>

                <div className="w-12 h-1 bg-blue-300 rounded-full mt-6" />

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* ================= TRADE-OFFS ================= */}

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">

          <div className="text-center mb-12">

            <span className="text-orange-500 font-bold tracking-widest uppercase text-sm">
              A realistic perspective
            </span>

            <h2 className="text-3xl md:text-4xl font-black text-blue-950 mt-4">
              The trade-offs to think about
            </h2>

            <p className="max-w-2xl mx-auto text-slate-600 mt-5 leading-relaxed">
              Online learning offers flexibility, but it also requires a
              supportive home environment and a few practical arrangements.
            </p>

          </div>

          <div className="max-w-3xl mx-auto bg-orange-50 rounded-3xl p-8 md:p-10 border border-orange-100">

            <ul className="space-y-5">

              {tradeoffs.map((item, index) => (
                <li key={index} className="flex items-start gap-4">

                  <div className="w-8 h-8 shrink-0 rounded-full bg-orange-500 text-white flex items-center justify-center">
                    <CheckCircle size={18} />
                  </div>

                  <span className="text-slate-700 leading-relaxed pt-1">
                    {item}
                  </span>

                </li>
              ))}

            </ul>

          </div>

        </div>
      </section>

      {/* ================= ONLINE VS TRADITIONAL ================= */}

      <section className="py-20 bg-orange-50">
        <div className="container mx-auto px-6">

          <div className="text-center mb-14">

            <span className="text-orange-600 font-bold uppercase tracking-widest text-sm">
              A side-by-side comparison
            </span>

            <h2 className="text-3xl md:text-4xl font-black text-blue-950 mt-4">
              Online vs traditional at a glance
            </h2>

          </div>

          <div className="max-w-5xl mx-auto overflow-hidden rounded-3xl border border-orange-100 shadow-lg bg-white">

            <div className="overflow-x-auto">

              <table className="w-full min-w-[650px] border-collapse">

                <thead>
                  <tr className="bg-blue-950 text-white">

                    <th className="p-5 text-left">
                      Feature
                    </th>

                    <th className="p-5 text-left">
                      Online school (Edulectual K12)
                    </th>

                    <th className="p-5 text-left">
                      Traditional school
                    </th>

                  </tr>
                </thead>

                <tbody>

                  {comparison.map((row, index) => (
                    <tr
                      key={row.feature}
                      className={`border-b border-slate-100 ${
                        index % 2 === 0 ? "bg-white" : "bg-slate-50"
                      }`}
                    >

                      <th className="p-5 text-left font-bold text-blue-950">
                        {row.feature}
                      </th>

                      <td className="p-5 text-slate-700">
                        {row.online}
                      </td>

                      <td className="p-5 text-slate-600">
                        {row.traditional}
                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>

          </div>

        </div>
      </section>

      {/* ================= HOW WE HANDLE TRADE-OFFS ================= */}

      <section className="py-16 bg-emerald-50">
        <div className="container mx-auto px-6">

          <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-sm border border-emerald-100 p-8 md:p-12 flex flex-col md:flex-row items-start gap-6">

            <div className="w-16 h-16 shrink-0 rounded-2xl bg-emerald-600 text-white flex items-center justify-center">
              <Lightbulb size={30} />
            </div>

            <div>

              <h2 className="text-2xl md:text-3xl font-black text-blue-950 mb-4">
                How Edulectual K12 handles the trade-offs
              </h2>

              <p className="text-slate-600 leading-relaxed">
                We keep live sessions age-appropriate, build in off-screen
                tasks, run group activities and a learner council, and give
                parents clear guidance on setup and routines.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* ================= FULLY ONLINE SCHOOL ================= */}

      <section className="py-20 bg-emerald-50">
        <div className="container mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Image */}

            <div className="relative max-w-lg mx-auto">

              <div className="absolute -top-4 -left-4 w-32 h-32 border-2 border-emerald-300 rounded-3xl" />

              <div className="relative rounded-[2rem] overflow-hidden shadow-xl">

                <img
                  src="/assets/images/girl-curly.jpg"
                  alt="Girl writing notes beside her laptop"
                  loading="lazy"
                  className="w-full h-[300px] md:h-[380px] object-cover"
                />

              </div>

            </div>

            {/* Content */}

            <div>

              <span className="text-emerald-700 font-bold uppercase tracking-widest text-sm">
                Our educational model
              </span>

              <h2 className="text-3xl md:text-4xl font-black text-blue-950 mt-4 mb-6">
                Why We Are a Fully Online School With No Campus
              </h2>

              <p className="text-slate-600 leading-relaxed">
                Edulectual K12 Online School has no campus, and that is by
                design. Every class, assessment and parent meeting happens
                online. This page explains why we chose to be fully online
                rather than adding online classes to a physical school.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* ================= WHY NO CAMPUS ================= */}

      <section className="py-20 bg-yellow-50">
        <div className="container mx-auto px-6">

          <div className="text-center mb-14">

            <span className="text-blue-600 font-bold uppercase tracking-widest text-sm">
              Our philosophy
            </span>

            <h2 className="text-3xl md:text-4xl font-black text-blue-950 mt-4">
              Why we chose to be fully online
            </h2>

            <p className="max-w-2xl mx-auto text-slate-600 mt-5 leading-relaxed">
              Our online-first approach allows us to focus on teaching,
              learner support, technology and families rather than campus
              infrastructure.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {campusAlternatives.map((item, index) => (
              <div
                key={item.title}
                className="bg-white rounded-3xl p-8 shadow-sm border border-yellow-100 hover:shadow-xl hover:-translate-y-1 transition-all"
              >

                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 ${
                  index === 0
                    ? "bg-orange-500"
                    : index === 1
                    ? "bg-blue-600"
                    : "bg-emerald-600"
                }`}>
                  {item.icon}
                </div>

                <h3 className="text-xl font-black text-blue-950 mb-4">
                  {item.title}
                </h3>

                <p className="text-slate-600 leading-relaxed text-sm">
                  {item.description}
                </p>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* ================= WHAT WE DO INSTEAD OF A CAMPUS ================= */}

      <section className="py-20 bg-violet-50">
        <div className="container mx-auto px-6">

          <div className="text-center mb-12">

            <span className="text-violet-600 font-bold tracking-widest uppercase text-sm">
              Community beyond the classroom
            </span>

            <h2 className="text-3xl md:text-4xl font-black text-blue-950 mt-4">
              What we do instead of a campus
            </h2>

          </div>

          <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-violet-100 p-8 md:p-10 shadow-sm">

            <ul className="space-y-5">

              {onlineAlternatives.map((item, index) => (
                <li key={index} className="flex items-start gap-4">

                  <div className="w-8 h-8 shrink-0 bg-violet-600 text-white rounded-full flex items-center justify-center">
                    <CheckCircle size={18} />
                  </div>

                  <span className="text-slate-700 leading-relaxed pt-1">
                    {item}
                  </span>

                </li>
              ))}

            </ul>

            <div className="mt-8 p-5 bg-violet-50 rounded-2xl">

              <p className="text-violet-900 font-semibold leading-relaxed">
                We believe a child's school experience extends beyond the
                screen. Families are encouraged to combine online learning
                with local friendships, sports, clubs, movement and hands-on
                experiences.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* ================= ONLINE SCHOOL INFORMATION ================= */}

      <section className="py-20 bg-orange-50">
        <div className="container mx-auto px-6">

          <div className="text-center mb-14">

            <span className="text-orange-600 font-bold uppercase tracking-widest text-sm">
              A balanced approach
            </span>

            <h2 className="text-3xl md:text-4xl font-black text-blue-950 mt-4">
              Life as an online learner
            </h2>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {onlineSchoolInfo.map((item) => (
              <div
                key={item.title}
                className={`${item.color} p-8 rounded-3xl border border-white shadow-sm hover:shadow-xl transition-all`}
              >

                <div className="w-14 h-14 bg-blue-950 text-white rounded-2xl flex items-center justify-center mb-6">
                  {item.icon}
                </div>

                <h3 className="text-xl font-black text-blue-950 mb-4">
                  {item.title}
                </h3>

                <p className="text-slate-600 leading-relaxed text-sm">
                  {item.description}
                </p>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* ================= FAQ ================= */}

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-12 items-start">

            {/* FAQ Intro */}

            <div>

              <span className="text-blue-600 font-bold tracking-widest uppercase text-sm">
                FAQs
              </span>

              <h2 className="text-3xl md:text-4xl font-black text-blue-950 mt-4">
                Frequently asked questions
              </h2>

              <p className="text-slate-600 mt-5">
                Still deciding? Explore more about online schooling,
                admissions, requirements and how our classes work.
              </p>

              {/* Related Links */}

              <div className="flex flex-wrap gap-3 mt-8">

                {[
                  {
                    label: "Who online school suits",
                    href: "/who-should-register",
                  },
                  {
                    label: "How our online classes work",
                    href: "/how-it-works",
                  },
                  {
                    label: "What you need at home",
                    href: "/essential-requirements",
                  },
                  {
                    label: "Why we are fully online",
                    href: "/why-online-school",
                  },
                ].map((link) => (
                  <Link
                    key={link.label}
                    to={link.href}
                    className="px-4 py-2 rounded-full border border-blue-200 bg-blue-50 text-blue-800 text-sm font-semibold hover:bg-blue-950 hover:text-white transition"
                  >
                    {link.label}
                  </Link>
                ))}

              </div>

            </div>

            {/* FAQ Items */}

            <div className="space-y-4">

              {faqs.map((faq, index) => (
                <details
                  key={faq.question}
                  className="group bg-slate-50 border border-slate-200 rounded-2xl p-6"
                  open={index === 0}
                >

                  <summary className="cursor-pointer list-none flex justify-between items-center gap-4 font-bold text-blue-950">

                    {faq.question}

                    <span className="text-blue-600 text-xl group-open:rotate-45 transition-transform">
                      +
                    </span>

                  </summary>

                  <p className="text-slate-600 leading-relaxed mt-4">
                    {faq.answer}
                  </p>

                </details>
              ))}

            </div>

          </div>

        </div>
      </section>

      {/* ================= ADMISSIONS CTA ================= */}

      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-6">

          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-950 via-blue-800 to-blue-950 shadow-2xl">

            {/* Decorations */}

            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-sky-300/10 rounded-full blur-3xl" />

            <div className="relative z-10 grid lg:grid-cols-2 items-center">

              {/* CTA Content */}

              <div className="p-8 md:p-12 lg:p-16">

                <span className="inline-block px-4 py-2 rounded-full bg-blue-700 text-blue-100 text-sm font-bold mb-6">
                  Admissions open
                </span>

                <h2 className="text-3xl md:text-4xl font-black text-white mb-6">
                  Admissions for 2027-28 are open
                </h2>

                <p className="why-online-school-admissions-copy text-white leading-relaxed mb-6">
                  Try a free 2-week trial class with our teachers, then
                  apply when you are ready. The{" "}
                  <span className="font-black text-white">
                    ₹999
                  </span>{" "}
                  /{" "}
                  <span className="font-black text-white">
                    USD 12
                  </span>{" "}
                  registration fee is waived during our launch.
                </p>

                <p className="why-online-school-admissions-copy text-white mb-6 leading-relaxed">
                  Annual fees from{" "}
                  <span className="font-black text-white">
                    ₹71,000
                  </span>{" "}
                  (India) /{" "}
                  <span className="font-black text-white">
                    USD 2,200
                  </span>{" "}
                  (international families).
                </p>

                <Link
                  to="/fees"
                  className="inline-flex items-center gap-2 text-blue-200 font-bold mb-8 hover:text-white"
                >
                  See full fees <ArrowRight size={18} />
                </Link>

                <div className="flex flex-wrap gap-4">

                  <Link
                    to="/apply-now#free-trial"
                    className="inline-flex items-center gap-2 bg-white text-blue-950 font-bold px-6 py-4 rounded-xl transition-all trial-cta-no-hover"
                  >
                    Book a free 2-week trial
                    <ArrowRight size={18} />
                  </Link>

                  <Link
                    to="/apply-now#apply"
                    className="inline-flex items-center justify-center border border-white/50 text-white hover:bg-white hover:text-blue-950 font-bold px-6 py-4 rounded-xl transition-all apply-2027-28-cta"
                  >
                    Apply for 2027-28
                  </Link>

                </div>

              </div>

              {/* CTA Image */}

              <div className="h-[300px] lg:h-[400px] max-w-lg mx-auto">

                <img
                  src="/assets/images/family-gulf.jpg"
                  alt="Father and son looking at a laptop together at home"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ================= FOOTER ================= */}

      <footer className="bg-blue-950 text-white pt-16 pb-8">

        <div className="container mx-auto px-6">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">

            {/* Brand */}

            <div>

              <div className="flex items-center gap-3 mb-6">

                <div className="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center">
                  <GraduationCap size={22} className="text-white" />
                </div>

                <div>
                  <p className="font-black text-lg">
                    Edulectual K12
                  </p>

                  <p className="text-xs text-blue-300 tracking-widest">
                    ONLINE SCHOOL
                  </p>
                </div>

              </div>

              <p className="text-sm text-blue-200 leading-relaxed">
                Edulectual K12 Online School is a fully online school for
                Nursery to Grade 12, teaching the Pearson Edexcel British
                pathway and the Indian curriculum with NIOS exams to families
                in India, the Gulf, the UK, North America and Australia.
              </p>

            </div>

            {/* Footer Link Columns */}

            {Object.entries(footerLinks).map(([heading, links]) => (
              <div key={heading}>

                <h4 className="font-black text-lg mb-5">
                  {heading}
                </h4>

                <ul className="space-y-3">

                  {links.map((link) => (
                    <li key={link.label}>

                      <Link
                        to={link.href}
                        className="text-sm text-blue-200 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>

                    </li>
                  ))}

                </ul>

              </div>
            ))}

            {/* Contact */}

            <div>

              <h4 className="font-black text-lg mb-5">
                Contact
              </h4>

              <ul className="space-y-3 text-sm text-blue-200">

                <li>
                  <strong className="text-white">
                    India:
                  </strong>{" "}
                  +91 98117 73207
                </li>

                <li>
                  <strong className="text-white">
                    USA:
                  </strong>{" "}
                  +1 (425) 400-9246
                </li>

                <li>
                  <strong className="text-white">
                    Email:
                  </strong>{" "}
                  <a
                    href="mailto:farah@lmsathena.com"
                    className="hover:text-white break-all"
                  >
                    farah@lmsathena.com
                  </a>
                </li>

                <li>
                  <strong className="text-white">
                    WhatsApp:
                  </strong>{" "}
                  <a
                    href="https://wa.me/919811773207"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    +91 98117 73207
                  </a>
                </li>

                <li>
                  <strong className="text-white">
                    India Office:
                  </strong>{" "}
                  GF-20, Omaxe Square, Jasola District Centre, New Delhi – 110025
                </li>

                <li>
                  <strong className="text-white">
                    USA Office:
                  </strong>{" "}
                  600 1st Ave, Seattle, WA 98104
                </li>

              </ul>

              <p className="text-xs text-blue-300 mt-5 leading-relaxed">
                Edulectual K12 is a fully online school. Our offices handle
                administration only.
              </p>

              {/* Social Links */}

              <div className="mt-6">

                <h4 className="font-bold mb-4">
                  Follow us
                </h4>

                <div className="flex gap-3">

                  {/* YouTube */}

                  <a
                    href="https://www.youtube.com/@edulectualk12"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Edulectual K12 on YouTube"
                    className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center hover:scale-110 transition"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="20"
                      height="20"
                      aria-hidden="true"
                      fill="currentColor"
                    >
                      <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15.1V8.9L15.5 12z" />
                    </svg>
                  </a>

                  {/* LinkedIn */}

                  <a
                    href="https://www.linkedin.com/company/edulectual-k12/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Edulectual K12 on LinkedIn"
                    className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center hover:scale-110 transition"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="20"
                      height="20"
                      aria-hidden="true"
                      fill="currentColor"
                    >
                      <path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1-.02-5zM3 9.75h4v11.5H3zM9.5 9.75h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1v5.85h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75v5.29h-4z" />
                    </svg>
                  </a>

                </div>

              </div>

            </div>

          </div>

          {/* Footer Bottom */}

          <div className="border-t border-blue-800 mt-12 pt-8 flex flex-col gap-5 text-sm text-blue-300">

            <div className="flex flex-col md:flex-row justify-between gap-4">

              <p>
                © 2026 Edulectual K12 Online School. All rights reserved.
              </p>

              <p>
                Privacy <span>[PLACEHOLDER: link]</span> · Terms{" "}
                <span>[PLACEHOLDER: link]</span> · Refunds{" "}
                <span>[PLACEHOLDER: link]</span> · Safeguarding{" "}
                <span>[PLACEHOLDER: link]</span>
              </p>

            </div>

            <p className="text-xs">
              Pearson Edexcel and NIOS qualifications are awarded by those
              organisations.{" "}
              <span>
                [PLACEHOLDER: registered legal entity name]
              </span>
            </p>

          </div>

        </div>

      </footer>

      {/* ================= MOBILE CTA ================= */}

      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.1)] border-t border-slate-100 p-3 flex gap-3 md:hidden">

        <Link
          to="/apply-now#apply"
          className="flex-1 text-center bg-white border border-blue-950 text-blue-950 font-bold py-3 rounded-xl apply-2027-28-cta apply-2027-28-cta-blue"
        >
          Apply 2027-28
        </Link>

        <Link
          to="/apply-now#free-trial"
          className="flex-1 text-center bg-blue-950 text-white font-bold py-3 rounded-xl free-trial-cta trial-cta-no-hover"
        >
          Free 2-week trial
        </Link>

      </div>

    </div>
  );
};

export default WhyOnlineSchool;