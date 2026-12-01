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
  Sparkles,
  Award,
  CheckCircle2,
  Globe,
  Laptop,
} from "lucide-react";
import "../../Academics.css";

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
    <div className="academics-page">
      {/* Announcement Banner */}
      <div className="bg-blue-900 text-white text-center py-3 px-4 text-sm md:text-base">
        Admissions for 2027-28 are open. Founding families save 25% when they
        enrol by 31 March 2027.
        <a
          href="/fees"
          className="ml-2 font-bold underline underline-offset-4"
        >
          See fees and offers →
        </a>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[600px] overflow-hidden bg-gradient-to-br from-blue-50 via-blue-400 to-blue-950 flex items-center">
        <div className="absolute inset-0 bg-blue-950/10" />

        <div className="absolute top-10 left-10 w-36 h-36 bg-yellow-300/30 rounded-full blur-2xl" />
        <div className="absolute bottom-10 right-10 w-60 h-60 bg-pink-300/20 rounded-full blur-3xl" />

        <div className="container mx-auto px-6 py-16 relative z-10">
          <div className="academics-breadcrumb text-white/90 mb-8">
            <a href="/">Home</a> &gt; Programmes &gt; IGCSE (Grades 9–10)
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <Star size={16} fill="currentColor" />
                IGCSE | Grades 9–10
              </span>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Online IGCSE School for Grades 9–10
              </h1>

              <p className="text-lg md:text-xl leading-relaxed text-white/90">
                British Upper Secondary at Edulectual K12 covers Grades 9 and
                10, when students study for International GCSE qualifications.
                These are the first formal qualifications on the British
                pathway. Universities, sixth forms and employers look at them
                when students apply for the next stage. We teach the Pearson
                Edexcel International GCSE live online, with full exam
                preparation.
              </p>

              <div className="flex flex-wrap gap-4 mt-8">
                <a
                  href="/admissions#free-trial"
                  className="btn-primary inline-flex items-center gap-2 free-trial-cta trial-cta-no-hover"
                >
                  Book a free 2-week trial <ArrowRight size={18} />
                </a>

                <a
                  href="/admissions#apply"
                  className="btn-secondary inline-flex items-center gap-2 apply-2027-28-cta"
                >
                  Apply for 2027-28
                </a>
              </div>

              <div className="flex flex-wrap gap-4 mt-8">
                <div className="bg-white/15 backdrop-blur-md rounded-xl px-4 py-3">
                  <span className="font-bold block">Grades 9–10</span>
                  <span className="text-sm text-white/80">
                    British Upper Secondary
                  </span>
                </div>

                <div className="bg-white/15 backdrop-blur-md rounded-xl px-4 py-3">
                  <span className="font-bold block">Pearson Edexcel</span>
                  <span className="text-sm text-white/80">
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
      <section className="py-20 bg-gradient-to-br from-green-50 to-white">
        <div className="container mx-auto px-6">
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
      <section className="py-20 bg-orange-50">
        <div className="container mx-auto px-6">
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
      <section className="py-20 bg-yellow-50">
        <div className="container mx-auto px-6">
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
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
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
      <section className="py-20 bg-yellow-50">
        <div className="container mx-auto px-6">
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
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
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
      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-bold uppercase tracking-wider">
              The Edulectual Advantage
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

      {/* Admissions CTA */}
      <section className="py-20 bg-gradient-to-br from-blue-100 via-white to-orange-100">
        <div className="container mx-auto px-6">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-blue-900 via-blue-800 to-blue-950 shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-400/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 items-center">
              <div className="p-8 md:p-12 lg:p-14 text-white">
                <span className="inline-flex items-center gap-2 bg-white/15 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                  <Sparkles size={16} />
                  Admissions 2027-28
                </span>

                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Admissions for 2027-28 Are Open
                </h2>

                <p className="text-white/90 leading-relaxed mb-5">
                  Try a free 2-week trial class with our teachers, then apply
                  when you are ready. The{" "}
                  <span className="font-bold text-yellow-300">
                    ₹999 / USD 12
                  </span>{" "}
                  registration fee is waived during our launch.
                </p>

                <p className="text-white/90 mb-8">
                  Annual fees from{" "}
                  <span className="font-bold text-yellow-300">
                    ₹71,000
                  </span>{" "}
                  (India) /{" "}
                  <span className="font-bold text-yellow-300">
                    USD 2,200
                  </span>{" "}
                  (international families).
                  <a
                    href="/fees"
                    className="ml-2 text-yellow-300 underline underline-offset-4 font-bold"
                  >
                    See full fees →
                  </a>
                </p>

                <div className="flex flex-wrap gap-4">
                  <a
                    href="/admissions#free-trial"
                    className="btn-primary inline-flex items-center gap-2 free-trial-cta trial-cta-no-hover"
                  >
                    Book a free 2-week trial <ArrowRight size={18} />
                  </a>

                  <a
                    href="/admissions#apply"
                    className="btn-secondary inline-flex items-center gap-2 apply-2027-28-cta"
                  >
                    Apply for 2027-28
                  </a>
                </div>
              </div>

              <div className="h-full min-h-[320px] lg:min-h-[500px]">
                <img
                  src="/assets/images/toddler-parent.jpg"
                  alt="Mother and toddler waving at a laptop"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BritishUpperSecondary;