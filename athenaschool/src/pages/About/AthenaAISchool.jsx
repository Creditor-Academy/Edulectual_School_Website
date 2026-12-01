import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Globe,
  Users,
  Star,
  Laptop,
  CheckCircle,
  Lightbulb,
  Clock,
  ShieldCheck,
  ChevronRight,
  Brain,
  Sparkles,
  Monitor,
  Heart,
  School,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Target,
} from "lucide-react";

const K12OnlineSchoolPage = () => {
  const stages = [
    {
      title: "Kindergarten & Early Years",
      grade: "Nursery to KG",
      desc: "Play-based learning that builds language, numeracy, confidence and curiosity through age-appropriate online lessons.",
      icon: Sparkles,
    },
    {
      title: "Primary School",
      grade: "Grades 1–5",
      desc: "A strong foundation in core subjects, creative learning, digital skills and independent thinking.",
      icon: BookOpen,
    },
    {
      title: "Middle School",
      grade: "Grades 6–8",
      desc: "Developing subject knowledge, study skills, confidence and readiness for secondary-level learning.",
      icon: Brain,
    },
    {
      title: "Senior School",
      grade: "Grades 9–12",
      desc: "Choose the Pearson Edexcel pathway with International GCSE and A Levels, or the Indian pathway with NIOS.",
      icon: GraduationCap,
    },
  ];

  const curriculum = [
    {
      grade: "Nursery",
      focus: "Digital Awareness",
      learn:
        "Identifying smart devices and understanding how machines and technology help people.",
    },
    {
      grade: "LKG",
      focus: "Logical Foundations",
      learn:
        "Learning that devices follow commands, developing sequencing and basic logical thinking.",
    },
    {
      grade: "UKG",
      focus: "Problem Solving",
      learn:
        "Using age-appropriate digital tools, solving simple problems and practising responsible digital behaviour.",
    },
    {
      grade: "Grades 1–5",
      focus: "Creative Technology",
      learn:
        "Introduction to coding concepts, logical thinking, digital literacy and age-appropriate AI concepts.",
    },
  ];

  const benefits = [
    {
      title: "Play-Based Learning",
      desc: "Interactive activities, stories and games that make learning engaging and enjoyable.",
      icon: Sparkles,
    },
    {
      title: "Safety First",
      desc: "A teacher-led online learning environment with age-appropriate activities and guidance.",
      icon: ShieldCheck,
    },
    {
      title: "Future Ready",
      desc: "Developing curiosity, digital literacy, critical thinking and problem-solving skills.",
      icon: Brain,
    },
    {
      title: "Global Learning",
      desc: "Access to structured international and Indian learning pathways from wherever your family lives.",
      icon: Globe,
    },
  ];

  const pathways = [
    {
      title: "British Pathway",
      subtitle: "Pearson Edexcel",
      desc: "A structured British curriculum pathway progressing towards International GCSE and International A Level qualifications.",
      icon: Globe,
      links: [
        {
          label: "International GCSE",
          to: "/edexcel-international-gcse",
        },
        {
          label: "International A Level",
          to: "/edexcel-international-advanced-level",
        },
      ],
      color: "bg-blue-100",
    },
    {
      title: "Indian Pathway",
      subtitle: "NIOS",
      desc: "An Indian curriculum pathway leading towards NIOS Secondary and Senior Secondary examinations.",
      icon: BookOpen,
      links: [
        {
          label: "Indian Curriculum",
          to: "/ncf-india",
        },
        {
          label: "NIOS Senior School",
          to: "/senior-school",
        },
      ],
      color: "bg-yellow-100",
    },
  ];

  const faqs = [
    {
      question: "What does K12 mean?",
      answer:
        "K12 refers to the complete school education journey, from Kindergarten through Grade 12.",
    },
    {
      question: "Is Edulectual K12 a full-time school?",
      answer:
        "Yes. Edulectual K12 is designed as a full-time online school, not just tuition or an after-school course. Students follow structured learning programmes and work towards their chosen academic pathway.",
    },
    {
      question: "What curriculum pathways are available?",
      answer:
        "Students can choose the Pearson Edexcel British pathway, progressing towards International GCSE and International A Level qualifications, or the Indian curriculum pathway through NIOS.",
    },
    {
      question: "Can children study from another country?",
      answer:
        "Yes. Our online model enables families to access schooling from different countries, subject to programme, timetable and examination requirements.",
    },
    {
      question: "Is a K12 online school suitable for younger children?",
      answer:
        "Online learning for younger children works best with age-appropriate lessons, parental support, a suitable home learning environment and planned off-screen activities.",
    },
  ];

  const programmeLinks = [
    { label: "Early Years", to: "/early-years" },
    { label: "British Primary", to: "/british-primary" },
    { label: "Indian Primary", to: "/primary" },
    { label: "Middle School", to: "/middle" },
    { label: "IGCSE", to: "/british-upper-secondary" },
    { label: "A Levels", to: "/british-advanced-levels" },
    { label: "NIOS Senior School", to: "/senior-school" },
  ];

  const footerLinks = [
    { label: "Fees 2027–28", to: "/fees" },
    { label: "How to Apply", to: "/apply-now" },
    { label: "Class Timings", to: "/batch-timings" },
    { label: "Refer a Family", to: "/refer-a-parent" },
    { label: "FAQs", to: "/faq" },
  ];

  return (
    <div className="bg-white text-slate-800 font-sans overflow-hidden">
      {/* ANNOUNCEMENT */}
      <div className="bg-blue-900 text-white text-center px-4 py-3 text-sm font-semibold">
        Admissions for 2027–28 are open! Founding families save 25% when they
        enrol by 31 March 2027.
        <Link
          to="/fees"
          className="ml-2 text-yellow-300 underline underline-offset-4"
        >
          See fees and offers →
        </Link>
      </div>

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-yellow-50 py-20 md:py-28">
        <div className="absolute top-10 right-10 w-64 h-64 bg-yellow-200 rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-blue-200 rounded-full blur-3xl opacity-30" />

        <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="text-sm text-slate-500 mb-6">
              <Link to="/" className="hover:text-blue-600">
                Home
              </Link>{" "}
              <ChevronRight className="inline w-4 h-4" /> About{" "}
              <ChevronRight className="inline w-4 h-4" /> K12 Online School
            </div>

            <span className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-6">
              <Star size={16} fill="currentColor" />
              K12 Online School
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-blue-900 leading-tight">
              K12 Online School: Full-Time Schooling from Kindergarten to Grade
              12
            </h1>

            <p className="mt-6 text-lg md:text-xl leading-relaxed text-slate-600">
              "K12" means the whole of school, from Kindergarten through to
              Grade 12. A K12 online school teaches all of those years online
              as a full-time school, not as tuition or an after-school course.
              Edulectual K12 Online School is a K12 online school with two
              complete pathways and one consistent curriculum for every country
              we serve.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                to="/apply-now#free-trial"
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-7 py-4 rounded-full font-bold shadow-lg transition free-trial-cta trial-cta-no-hover"
              >
                Book a free 2-week trial
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/apply-now#apply"
                className="inline-flex items-center gap-2 bg-white border-2 border-blue-200 text-blue-900 px-7 py-4 rounded-full font-bold hover:bg-blue-50 transition"
              >
                Apply for 2027–28
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-10">
              <div className="bg-white rounded-2xl shadow-sm p-5 border border-blue-100">
                <div className="text-blue-600 font-bold text-2xl">
                  Nursery–12
                </div>
                <p className="text-sm text-slate-500 mt-1">Complete schooling</p>
              </div>

              <div className="bg-white rounded-2xl shadow-sm p-5 border border-yellow-100">
                <div className="text-yellow-600 font-bold text-2xl">
                  2 Pathways
                </div>
                <p className="text-sm text-slate-500 mt-1">
                  British & Indian
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-blue-200 rounded-[3rem] rotate-3" />

            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
              <img
                src="/assets/images/screen-call.jpg"
                alt="Laptop showing a video lesson"
                className="w-full h-[420px] md:h-[550px] object-cover"
              />
            </div>

            <div className="absolute -left-5 top-10 md:-left-10 bg-white shadow-xl rounded-2xl p-4 flex items-center gap-3">
              <div className="bg-pink-100 p-3 rounded-xl">
                <Monitor className="text-pink-600" />
              </div>
              <div>
                <p className="font-bold text-slate-800">
                  Live online classes
                </p>
                <p className="text-sm text-slate-500">Nursery to Grade 12</p>
              </div>
            </div>

            <div className="absolute -right-3 bottom-10 md:-right-6 bg-white shadow-xl rounded-2xl p-4 flex items-center gap-3">
              <div className="bg-yellow-100 p-3 rounded-xl">
                <Star className="text-yellow-600" />
              </div>
              <div>
                <p className="font-bold text-slate-800">Admissions open</p>
                <p className="text-sm text-slate-500">2027–28</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FULL-TIME SCHOOL CALLOUT */}
      <section className="py-12 px-6 bg-emerald-50">
        <div className="max-w-6xl mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-emerald-100 flex flex-col md:flex-row items-start gap-6">
          <div className="bg-emerald-500 text-white p-4 rounded-2xl">
            <Lightbulb size={30} />
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-blue-900">
              Full-time school, not tuition
            </h2>

            <p className="text-slate-600 text-lg mt-4 leading-relaxed">
              Our students are enrolled with us as their school. They follow a
              full timetable, study every core subject and take recognised exams
              at the end of Grade 10 and Grade 12. Tuition centres and video
              courses support school, but we are the school.
            </p>
          </div>
        </div>
      </section>

      {/* STAGES */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-blue-600 font-bold uppercase tracking-widest text-sm">
              The learning journey
            </span>

            <h2 className="text-4xl md:text-5xl font-extrabold text-blue-900 mt-4">
              Every stage under one roof
            </h2>

            <p className="mt-5 text-lg text-slate-600">
              From the first years of learning to senior school, students can
              progress through a connected educational journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stages.map((stage, index) => {
              const Icon = stage.icon;

              return (
                <div
                  key={stage.title}
                  className="bg-white border border-blue-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all rounded-3xl p-7"
                >
                  <div className="bg-blue-100 text-blue-600 p-4 rounded-2xl w-fit mb-6">
                    <Icon size={28} />
                  </div>

                  <span className="text-blue-600 font-bold text-sm">
                    {stage.grade}
                  </span>

                  <h3 className="text-xl font-bold text-blue-900 mt-2">
                    {stage.title}
                  </h3>

                  <p className="text-slate-600 mt-4 leading-relaxed">
                    {stage.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CURRICULUM TABLE */}
      <section className="bg-blue-50 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
            <div className="h-px flex-1 bg-blue-200" />

            <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900 text-center">
              Our Unique Curriculum
            </h2>

            <div className="h-px flex-1 bg-blue-200" />
          </div>

          <div className="overflow-x-auto rounded-3xl bg-white shadow-sm">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-blue-900 text-white uppercase text-sm tracking-wider">
                  <th className="py-5 px-6">Grade</th>
                  <th className="py-5 px-6">Level Focus</th>
                  <th className="py-5 px-6">What They Learn</th>
                </tr>
              </thead>

              <tbody>
                {curriculum.map((row, index) => (
                  <tr
                    key={row.grade}
                    className={`border-b border-blue-100 hover:bg-blue-50 transition-colors ${
                      index % 2 === 0 ? "bg-white" : "bg-slate-50"
                    }`}
                  >
                    <td className="py-6 px-6 font-bold text-blue-900">
                      {row.grade}
                    </td>

                    <td className="py-6 px-6 text-blue-700 font-semibold">
                      {row.focus}
                    </td>

                    <td className="py-6 px-6 text-slate-600 leading-relaxed">
                      {row.learn}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-sm text-slate-500 mt-5">
            Technology-related activities are intended to complement the broader
            academic learning journey.
          </p>
        </div>
      </section>

      {/* WHY FAMILIES CHOOSE US */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-bold uppercase tracking-widest text-sm">
              Our approach
            </span>

            <h2 className="text-4xl md:text-5xl font-extrabold text-blue-900 mt-4">
              Why Families Choose Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group border border-blue-200 rounded-3xl p-8 flex flex-col justify-between hover:bg-blue-900 hover:text-white transition-all duration-300"
                >
                  <div>
                    <span className="text-4xl font-extrabold text-blue-300 group-hover:text-yellow-300">
                      0{index + 1}
                    </span>

                    <div className="mt-6 bg-blue-100 group-hover:bg-white/10 p-4 rounded-2xl w-fit">
                      <Icon className="text-blue-600 group-hover:text-white" size={30} />
                    </div>
                  </div>

                  <div className="mt-8">
                    <h3 className="text-xl font-bold mb-3">{item.title}</h3>

                    <p className="text-sm opacity-80 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TWO PATHWAYS */}
      <section className="py-20 px-6 bg-yellow-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-blue-600 font-bold uppercase tracking-widest text-sm">
              Academic choices
            </span>

            <h2 className="text-4xl md:text-5xl font-extrabold text-blue-900 mt-4">
              Two pathways, one online school
            </h2>

            <p className="text-lg text-slate-600 mt-5">
              Families can select the curriculum pathway that best fits their
              child's academic plans and future goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pathways.map((pathway) => {
              const Icon = pathway.icon;

              return (
                <div
                  key={pathway.title}
                  className="bg-white p-8 md:p-10 rounded-[2rem] shadow-sm border border-yellow-100 hover:shadow-xl transition"
                >
                  <div className={`${pathway.color} p-4 rounded-2xl w-fit`}>
                    <Icon size={30} className="text-blue-900" />
                  </div>

                  <p className="text-blue-600 font-bold mt-6">
                    {pathway.subtitle}
                  </p>

                  <h3 className="text-3xl font-extrabold text-blue-900 mt-2">
                    {pathway.title}
                  </h3>

                  <p className="text-slate-600 leading-relaxed mt-4">
                    {pathway.desc}
                  </p>

                  <div className="mt-8 space-y-3">
                    {pathway.links.map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        className="flex items-center justify-between p-4 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-900 font-semibold transition"
                      >
                        {link.label}
                        <ArrowRight size={18} />
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/pathway"
              className="inline-flex items-center gap-2 text-blue-700 font-bold hover:text-blue-900"
            >
              Compare the British and Indian pathways
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <span className="text-blue-600 font-bold uppercase tracking-widest text-sm">
              FAQ
            </span>

            <h2 className="text-4xl md:text-5xl font-extrabold text-blue-900 mt-4">
              Frequently asked questions
            </h2>

            <p className="text-slate-600 mt-5 text-lg">
              Learn more about our programmes, pathways and online school.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">
              <Link
                to="/programs"
                className="bg-blue-100 text-blue-800 px-4 py-3 rounded-full text-sm font-semibold hover:bg-blue-200 transition"
              >
                All programmes
              </Link>

              <Link
                to="/pathway"
                className="bg-yellow-100 text-yellow-800 px-4 py-3 rounded-full text-sm font-semibold hover:bg-yellow-200 transition"
              >
                British vs Indian pathway
              </Link>

              <Link
                to="/how-it-works"
                className="bg-emerald-100 text-emerald-800 px-4 py-3 rounded-full text-sm font-semibold hover:bg-emerald-200 transition"
              >
                How online school works
              </Link>

              <Link
                to="/fees"
                className="bg-pink-100 text-pink-800 px-4 py-3 rounded-full text-sm font-semibold hover:bg-pink-200 transition"
              >
                Fees
              </Link>

              <Link
                to="/apply-now"
                className="bg-slate-200 text-slate-800 px-4 py-3 rounded-full text-sm font-semibold hover:bg-slate-300 transition"
              >
                Apply for 2027–28
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="bg-white p-6 rounded-2xl border border-blue-100 shadow-sm group"
                open={index === 0}
              >
                <summary className="font-bold text-blue-900 text-lg cursor-pointer list-none flex items-center justify-between gap-4">
                  {faq.question}
                  <ChevronRight className="group-open:rotate-90 transition-transform text-blue-600 flex-shrink-0" />
                </summary>

                <p className="text-slate-600 mt-4 leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ADMISSIONS CTA */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden bg-blue-900 rounded-[3rem] text-white grid grid-cols-1 lg:grid-cols-2">
            <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-blue-500/20 blur-3xl" />

            <div className="relative p-8 md:p-12 lg:p-16 flex flex-col justify-center">
              <span className="bg-yellow-300 text-blue-900 px-4 py-2 rounded-full font-bold text-sm w-fit">
                Admissions 2027–28
              </span>

              <h2 className="text-4xl md:text-5xl font-extrabold mt-6 leading-tight">
                Start your child's learning journey
              </h2>

              <p className="text-blue-100 mt-6 text-lg leading-relaxed">
                Try a free 2-week trial class with our teachers, then apply when
                you are ready. The ₹999 / USD 12 registration fee is waived
                during our launch.
              </p>

              <p className="mt-6 text-blue-100 leading-relaxed">
                Annual fees from{" "}
                <span className="text-yellow-300 font-bold">₹71,000</span>{" "}
                (India) /{" "}
                <span className="text-yellow-300 font-bold">USD 2,200</span>{" "}
                (international families).
              </p>

              <Link
                to="/fees"
                className="text-yellow-300 underline underline-offset-4 font-semibold mt-4 w-fit"
              >
                See full fees →
              </Link>

              <div className="flex flex-wrap gap-4 mt-8">
                <Link
                  to="/apply-now#free-trial"
                  className="bg-yellow-300 text-blue-900 px-7 py-4 rounded-full font-bold transition inline-flex items-center gap-2 free-trial-cta free-trial-cta-blue trial-cta-no-hover"
                >
                  Book a free 2-week trial
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to="/apply-now#apply"
                  className="bg-white text-blue-900 px-7 py-4 rounded-full font-bold hover:bg-blue-100 transition"
                >
                  Apply for 2027–28
                </Link>
              </div>
            </div>

            <div className="relative min-h-[350px] lg:min-h-full">
              <img
                src="/assets/images/boy-tablet.jpg"
                alt="Boy joining an online class from home on a laptop"
                className="w-full h-full object-cover min-h-[350px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-300 pt-16 pb-10 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
            {/* BRAND */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-5">
                <div className="bg-blue-600 p-3 rounded-xl">
                  <GraduationCap className="text-white" size={28} />
                </div>

                <div>
                  <h3 className="text-white text-xl font-extrabold">
                    Edulectual K12
                  </h3>
                  <p className="text-xs tracking-widest text-blue-300">
                    ONLINE SCHOOL
                  </p>
                </div>
              </div>

              <p className="text-sm leading-relaxed">
                Edulectual K12 Online School is a fully online school for
                Nursery to Grade 12, teaching the Pearson Edexcel British
                pathway and the Indian curriculum with NIOS exams to families in
                India, the Gulf, the UK, North America and Australia.
              </p>
            </div>

            {/* PROGRAMMES */}
            <div>
              <h4 className="text-white font-bold text-lg mb-5">
                Programmes
              </h4>

              <ul className="space-y-3 text-sm">
                {programmeLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="hover:text-yellow-300 transition"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* ADMISSIONS */}
            <div>
              <h4 className="text-white font-bold text-lg mb-5">
                Admissions
              </h4>

              <ul className="space-y-3 text-sm">
                {footerLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="hover:text-yellow-300 transition"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* SCHOOL */}
            <div>
              <h4 className="text-white font-bold text-lg mb-5">School</h4>

              <ul className="space-y-3 text-sm">
                <li>
                  <Link to="/about" className="hover:text-yellow-300">
                    About us
                  </Link>
                </li>
                <li>
                  <Link to="/our-leaders" className="hover:text-yellow-300">
                    Our leaders
                  </Link>
                </li>
                <li>
                  <Link
                    to="/values-and-ethos"
                    className="hover:text-yellow-300"
                  >
                    Our values
                  </Link>
                </li>
                <li>
                  <Link to="/how-it-works" className="hover:text-yellow-300">
                    How it works
                  </Link>
                </li>
                <li>
                  <Link
                    to="/special-education"
                    className="hover:text-yellow-300"
                  >
                    Special education
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-yellow-300">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* CONTACT */}
            <div>
              <h4 className="text-white font-bold text-lg mb-5">Contact</h4>

              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Phone size={18} className="text-blue-400 mt-1 shrink-0" />
                  <span>India: +91 98117 73207</span>
                </li>

                <li className="flex items-start gap-3">
                  <Phone size={18} className="text-blue-400 mt-1 shrink-0" />
                  <span>USA: +1 (425) 400-9246</span>
                </li>

                <li className="flex items-start gap-3">
                  <Mail size={18} className="text-blue-400 mt-1 shrink-0" />
                  <a
                    href="mailto:farah@lmsathena.com"
                    className="hover:text-yellow-300 break-all"
                  >
                    farah@lmsathena.com
                  </a>
                </li>

                <li className="flex items-start gap-3">
                  <MessageCircle
                    size={18}
                    className="text-blue-400 mt-1 shrink-0"
                  />
                  <a
                    href="https://wa.me/919811773207"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-yellow-300"
                  >
                    WhatsApp
                  </a>
                </li>

                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-blue-400 mt-1 shrink-0" />
                  <span>
                    India Office: GF-20, Omaxe Square, Jasola District Centre,
                    New Delhi – 110025
                  </span>
                </li>

                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-blue-400 mt-1 shrink-0" />
                  <span>USA Office: 600 1st Ave, Seattle, WA 98104</span>
                </li>
              </ul>

              <p className="text-xs text-slate-400 mt-5 leading-relaxed">
                Edulectual K12 is a fully online school. Our offices handle
                administration only.
              </p>
            </div>
          </div>

          {/* SOCIAL */}
          <div className="border-t border-slate-800 mt-12 pt-8">
            <h4 className="text-white font-bold mb-4">Follow us</h4>

            <div className="flex gap-4 flex-wrap">
              <a
                href="https://www.youtube.com/@edulectualk12"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-800 hover:bg-red-600 p-3 rounded-xl transition"
                aria-label="YouTube"
              >
                <Globe size={20} />
              </a>

              <a
                href="https://www.linkedin.com/company/edulectual-k12/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-800 hover:bg-blue-600 p-3 rounded-xl transition"
                aria-label="LinkedIn"
              >
                <Users size={20} />
              </a>
            </div>
          </div>

          {/* FOOTER BOTTOM */}
          <div className="border-t border-slate-800 mt-8 pt-8 flex flex-col gap-4 text-xs text-slate-400">
            <p>
              © 2026 Edulectual K12 Online School. All rights reserved. ·
              Privacy [PLACEHOLDER: link] · Terms [PLACEHOLDER: link] · Refunds
              [PLACEHOLDER: link] · Safeguarding [PLACEHOLDER: link]
            </p>

            <p>
              Pearson Edexcel and NIOS qualifications are awarded by those
              organisations. [PLACEHOLDER: registered legal entity name]
            </p>
          </div>
        </div>
      </footer>

      {/* MOBILE STICKY CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white shadow-[0_-5px_25px_rgba(0,0,0,0.12)] p-3 flex gap-3 md:hidden">
        <Link
          to="/apply-now#apply"
          className="flex-1 text-center bg-white border-2 border-blue-600 text-blue-900 py-3 rounded-full font-bold"
        >
          Apply 2027–28
        </Link>

        <Link
          to="/apply-now#free-trial"
          className="flex-1 text-center bg-blue-600 text-white py-3 rounded-full font-bold free-trial-cta trial-cta-no-hover"
        >
          Free 2-week trial
        </Link>
      </div>

      {/* MOBILE CTA SPACING */}
      <div className="h-20 md:hidden" />
    </div>
  );
};

export default K12OnlineSchoolPage;