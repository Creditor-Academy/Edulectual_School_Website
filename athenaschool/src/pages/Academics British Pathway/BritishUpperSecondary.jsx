import React, { useState } from "react";
import {
  BookOpen,
  Monitor,
  Clock,
  Star,
  Tag,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  ClipboardCheck,
  Lightbulb,
  Users,
  MessageCircle,
  Award,
  CheckCircle2,
  Globe,
  Laptop,
} from "lucide-react";
import "../../Academics.css";
import AdmissionsCTA from "../../components/AdmissionsCTA";

const BritishUpperSecondary = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const teachingPoints = [
    "Live lessons on a fixed timetable for each region.",
    "Regular past-paper practice and teacher feedback on exam technique.",
    "Mock exams before the real series.",
    "Revision sessions in the run-up to exams.",
  ];

  const faqs = [
    {
      question: "Is the IGCSE recognised for university?",
      answer:
        "International GCSE grades are widely used by schools, colleges and universities as evidence of achievement at age 16. Check each university's entry requirements.",
    },
    {
      question: "Where will my child sit the exams?",
      answer:
        "At a Pearson-approved exam centre near you. We help you find one.",
    },
    {
      question: "Are exam fees included?",
      answer: "No. Exam entry fees are paid directly to the exam centre.",
    },
  ];

  const highlights = [
    {
      icon: <ClipboardCheck size={28} />,
      title: "Exam Preparation",
      description:
        "Build confidence through structured revision and exam-focused practice.",
      color: "blue",
    },
    {
      icon: <Users size={28} />,
      title: "Expert Teaching",
      description:
        "Learn through live online classes and personalised teacher feedback.",
      color: "green",
    },
    {
      icon: <GraduationCap size={28} />,
      title: "Future Opportunities",
      description:
        "Prepare for International A Levels and future academic opportunities.",
      color: "purple",
    },
  ];

  return (
    <main className="g-home overflow-hidden bg-white text-slate-800">


      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#eef3ff] via-[#f8f1ff] to-[#fff2e8] pb-24 pt-10 md:pt-14 lg:pb-28">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#ffe9c8]/80" />
        <div className="absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-[#ccefe9]/80" />

        <div className="relative z-10 mx-auto max-w-[1200px] px-5 lg:px-10">
          <div className="mb-7 text-sm font-semibold text-[#172554]">
            <a href="/">Home</a> &gt; Programmes &gt; IGCSE (Grades 9–10)
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="max-w-xl text-slate-800">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.08em] text-teal-700 shadow-sm">
                <Star size={16} fill="currentColor" />
                IGCSE | Grades 9–10
              </span>

              <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-[#172554] sm:text-5xl lg:text-[48px]">
                Online IGCSE School for Grades 9–10
              </h1>

              <p className="mt-5 text-sm leading-[1.85] text-slate-600 sm:text-base">
                British Upper Secondary at Athena AI School covers Grades 9 and
                10, when students study for International GCSE qualifications.
                These are the first formal qualifications on the British
                pathway. Universities, sixth forms and employers look at them
                when students apply for the next stage. We teach the Pearson
                Edexcel International GCSE live online, with full exam
                preparation.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="/admissions#free-trial"
                  className="inline-flex items-center gap-2 rounded-full bg-[#ffc928] px-5 py-3 text-sm font-extrabold text-[#172554] shadow-[0_4px_0_#d9a500] free-trial-cta free-trial-cta-blue trial-cta-no-hover"
                >
                  Book a free 2-week trial <ArrowRight size={18} />
                </a>

                <a
                  href="/admissions#apply"
                  className="inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-blue-600 bg-white px-5 py-3 text-sm font-extrabold text-blue-700 transition hover:bg-blue-50 apply-2027-28-cta apply-2027-28-cta-blue"
                >
                  Apply for 2027-28
                </a>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <div className="rounded-full border border-white bg-white/95 px-3 py-1.5 text-[11px] font-bold text-slate-700 shadow-sm">
                  <span className="font-bold block">Grades 9–10</span>
                  <span className="ml-1 text-slate-500">
                    British Upper Secondary
                  </span>
                </div>

                <div className="rounded-full border border-white bg-white/95 px-3 py-1.5 text-[11px] font-bold text-slate-700 shadow-sm">
                  <span className="font-bold block">Pearson Edexcel</span>
                  <span className="ml-1 text-slate-500">
                    International GCSE
                  </span>
                </div>
              </div>
            </div>

            <div className="relative flex justify-center items-center">
              <div className="absolute w-80 h-80 md:w-[420px] md:h-[420px] border-2 border-white/30 rounded-full" />

              <div className="relative z-10 w-full max-w-lg">
                <img
                  src="/assets/images/stage-igcse.jpg"
                  alt="Student studying with a laptop and headphones"
                  className="w-full h-[400px] md:h-[480px] object-cover rounded-[2rem] shadow-2xl border-8 border-white/20"
                />

                <div className="absolute -left-5 top-10 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-pink-100 flex items-center justify-center">
                    <Monitor className="text-blue-900" />
                  </div>
                  <div>
                    <p className="font-bold text-blue-950">
                      Live online classes
                    </p>
                    <p className="text-sm text-gray-500">
                      Nursery to Grade 12
                    </p>
                  </div>
                </div>

                <div className="absolute -right-4 bottom-10 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center">
                    <Star className="text-yellow-600" fill="currentColor" />
                  </div>
                  <div>
                    <p className="font-bold text-blue-950">
                      Admissions open
                    </p>
                    <p className="text-sm text-gray-500">2027-28</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What is IGCSE & Subjects */}
      <section className="py-20 lg:py-28 bg-[#f5f8fc]">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-green-100 hover:-translate-y-1 transition-transform">
              <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center text-white mb-6">
                <Monitor size={30} />
              </div>

              <h2 className="text-2xl md:text-3xl font-bold text-blue-950 mb-4">
                What is an International GCSE?
              </h2>

              <p className="text-gray-600 leading-relaxed">
                The International GCSE is a two-year, subject-based
                qualification for students aged around 14 to 16. Each subject
                is assessed by exams at the end of the course and graded 9 to
                1, with 9 the highest. Students usually take several subjects,
                and these grades shape A Level choices and university
                applications.
              </p>
            </div>

            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-green-100 hover:-translate-y-1 transition-transform">
              <div className="w-16 h-16 rounded-2xl bg-teal-600 flex items-center justify-center text-white mb-6">
                <BookOpen size={30} />
              </div>

              <h2 className="text-2xl md:text-3xl font-bold text-blue-950 mb-4">
                Subjects We Offer
              </h2>

              <p className="text-gray-600 leading-relaxed">
                <span className="text-orange-600 font-semibold">
                  [PLACEHOLDER: confirm the subject list, e.g. English
                  Language, English Literature, Mathematics, Further Pure
                  Mathematics, Biology, Chemistry, Physics, Computer Science,
                  Economics, Business, Geography, History and a second
                  language.]
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Teaching Approach */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-orange-600 font-bold uppercase tracking-wider">
              Our Learning Approach
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-blue-950 mt-3">
              How We Teach International GCSE Online
            </h2>

            <p className="text-gray-600 mt-4 leading-relaxed">
              Structured teaching, focused exam preparation and regular
              feedback help students build the skills and confidence needed
              for their International GCSE examinations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teachingPoints.map((point, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all"
              >
                <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center mb-4">
                  <CheckCircle2 size={26} />
                </div>

                <p className="text-gray-700 leading-relaxed font-semibold">
                  {point}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Exams and Progression */}
      <section className="py-20 lg:py-28 bg-[#f7f9fc]">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-lg">
              <div className="w-16 h-16 rounded-2xl bg-yellow-500 flex items-center justify-center text-white mb-6">
                <Award size={30} />
              </div>

              <h2 className="text-2xl md:text-3xl font-bold text-blue-950 mb-4">
                Sitting the Exams
              </h2>

              <p className="text-gray-600 leading-relaxed">
                Students sit Pearson Edexcel exams in person at an approved
                exam centre. We help families find a centre nearby and explain
                the entry process and deadlines. Exam entry fees are not part
                of tuition and are paid directly to the exam centre.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-lg">
              <div className="w-16 h-16 rounded-2xl bg-purple-600 flex items-center justify-center text-white mb-6">
                <GraduationCap size={30} />
              </div>

              <h2 className="text-2xl md:text-3xl font-bold text-blue-950 mb-4">
                After International GCSE
              </h2>

              <p className="text-gray-600 leading-relaxed">
                Most students continue to International A Level with us in
                Grades 11–12. Our A Level page explains subject choices and
                university routes.
              </p>

              <a
                href="/british-advanced-levels"
                className="mt-6 inline-flex items-center gap-2 text-purple-700 font-bold hover:gap-3 transition-all"
              >
                Explore A Levels <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Fees */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-10">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-bold uppercase tracking-wider">
              Investment in Education
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-blue-950 mt-3">
              IGCSE Fees 2027-28
            </h2>
          </div>

          <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-50 to-orange-50 border border-blue-100 rounded-3xl p-8 md:p-12 shadow-lg">
            <div className="flex gap-4 mb-6">
              <span className="w-14 h-14 rounded-2xl bg-orange-600 text-white flex items-center justify-center text-2xl font-bold">
                ₹
              </span>

              <span className="w-14 h-14 rounded-2xl bg-teal-600 text-white flex items-center justify-center text-2xl font-bold">
                $
              </span>
            </div>

            <p className="text-gray-700 text-lg leading-relaxed">
              2027-28 tuition for Grades 9–10 on the Edexcel pathway is{" "}
              <span className="text-blue-950 font-bold">
                ₹1,39,000
              </span>{" "}
              a year in India and{" "}
              <span className="text-blue-950 font-bold">
                USD 3,500
              </span>{" "}
              a year for international families in the UK, US, Canada and
              Australia (
              <span className="text-blue-950 font-bold">
                Gulf families: AED 9,000–11,000
              </span>
              ).
            </p>

            <a
              href="/fees"
              className="inline-flex items-center gap-2 mt-6 text-blue-700 font-bold hover:gap-3 transition-all"
            >
              See all fees <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Workload & Support */}
      <section className="py-20 lg:py-28 bg-[#f5f8fc]">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-10">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-orange-600 font-bold uppercase tracking-wider">
              Student Wellbeing
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-blue-950 mt-3">
              A Realistic Workload
            </h2>

            <p className="text-gray-600 mt-5 leading-relaxed">
              International GCSE years are busy. We help students plan a weekly
              routine that balances lessons, homework and revision with rest
              and activities, and teachers flag early if a student's workload
              needs adjusting.
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-lg p-8 md:p-10 border border-yellow-100">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="w-16 h-16 shrink-0 rounded-2xl bg-yellow-100 flex items-center justify-center text-yellow-700">
                <MessageCircle size={30} />
              </div>

              <div>
                <h3 className="text-2xl font-bold text-blue-950 mb-4">
                  Support Between Lessons
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  Students can post questions to teachers on the learning
                  platform between lessons and get help before small problems
                  become big ones.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <span className="text-blue-600 font-bold uppercase tracking-wider">
                FAQs
              </span>

              <h2 className="text-3xl md:text-4xl font-bold text-blue-950 mt-3">
                Frequently Asked Questions
              </h2>

              <p className="text-gray-600 mt-5">
                Still deciding? Explore more about our qualifications,
                programmes and admissions.
              </p>

              <div className="flex flex-wrap gap-3 mt-8">
                {[
                  {
                    label: "Edexcel International GCSE exams",
                    link: "/edexcel-international-gcse",
                  },
                  {
                    label: "Online A Levels",
                    link: "/british-advanced-levels",
                  },
                  {
                    label: "British Lower Secondary",
                    link: "/british-lower-secondary",
                  },
                  {
                    label: "Online school fees",
                    link: "/fees",
                  },
                  {
                    label: "Apply for 2027-28",
                    link: "/admissions",
                  },
                ].map((item, index) => (
                  <a
                    key={index}
                    href={item.link}
                    className="bg-blue-50 text-blue-800 border border-blue-100 px-4 py-2 rounded-full text-sm font-semibold hover:bg-blue-100 transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="border border-gray-200 rounded-2xl overflow-hidden shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenFaq(openFaq === index ? -1 : index)
                    }
                    className="w-full flex items-center justify-between gap-4 p-5 text-left bg-white hover:bg-blue-50 transition-colors"
                  >
                    <span className="font-bold text-blue-950">
                      {faq.question}
                    </span>

                    {openFaq === index ? (
                      <ChevronUp className="text-blue-600 shrink-0" />
                    ) : (
                      <ChevronDown className="text-blue-600 shrink-0" />
                    )}
                  </button>

                  {openFaq === index && (
                    <div className="px-5 pb-5 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Social Highlights */}
      <section className="py-20 lg:py-28 bg-[#f7f9fc]">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-10">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-bold uppercase tracking-wider">
              The Athena Advantage
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-blue-950 mt-3">
              A Strong Foundation for the Future
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.map((item, index) => (
              <div
                key={index}
                className={`highlight-card ${item.color} bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition-all`}
              >
                <div className="mb-6 w-14 h-14 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center">
                  {item.icon}
                </div>

                <h3 className="text-xl font-bold text-blue-950 mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AdmissionsCTA
        imageSrc="/assets/images/toddler-parent.jpg"
        imageAlt="Mother and toddler waving at a laptop"
      />
    </main>
  );
};

export default BritishUpperSecondary;
