import React from "react";
import { Link } from "react-router-dom";
import {
  Monitor,
  Clock,
  Star,
  BookOpen,
  ClipboardCheck,
  GraduationCap,
  Users,
  Headphones,
  Laptop,
  Wifi,
  MessageCircle,
  Heart,
  ArrowRight,
  CheckCircle2,
  Globe,
  ShieldCheck,
  HelpCircle,
} from "lucide-react";

export default function HowItWorks() {
  const programmes = [
    { label: "Early Years (Nursery–KG)", link: "/early-years" },
    { label: "Pre-Primary (Nursery, LKG, UKG)", link: "/pre-primary" },
    { label: "British Primary (Grades 1–5)", link: "/british-primary" },
    { label: "Indian Primary (Grades 1–5)", link: "/primary" },
    {
      label: "British Lower Secondary (Grades 6–8)",
      link: "/british-lower-secondary",
    },
    { label: "Indian Middle School (Grades 6–8)", link: "/middle" },
    { label: "IGCSE (Grades 9–10)", link: "/british-upper-secondary" },
    {
      label: "A Levels (Grades 11–12)",
      link: "/british-advanced-levels",
    },
    { label: "NIOS Senior School (Grades 9–12)", link: "/senior-school" },
  ];

  const pathways = [
    { label: "British vs Indian pathway", link: "/pathway" },
    { label: "Pearson Edexcel", link: "/edexcel-uk" },
    {
      label: "Edexcel International GCSE",
      link: "/edexcel-international-gcse",
    },
    {
      label: "Edexcel International A Level",
      link: "/edexcel-international-advanced-level",
    },
    { label: "NCF and the Indian pathway", link: "/ncf-india" },
  ];

  const admissions = [
    { label: "How to apply", link: "/apply-now" },
    { label: "Who should register", link: "/who-should-register" },
    { label: "Class timings", link: "/batch-timings" },
    { label: "What you need at home", link: "/essential-requirements" },
    { label: "Refer a family", link: "/refer-a-parent" },
  ];

  const aboutLinks = [
    { label: "About us", link: "/about" },
    { label: "Our leaders", link: "/our-leaders" },
    { label: "Our teachers", link: "/meet-our-academic-crew" },
    { label: "Mission, vision and values", link: "/values-and-ethos" },
    { label: "Why choose us", link: "/what-sets-us-apart" },
    { label: "How online school works", link: "/how-it-works" },
    { label: "Accreditation", link: "/affiliations-accreditation" },
  ];

  const resources = [
    { label: "FAQs", link: "/faq" },
    { label: "Help and support", link: "/resources" },
    { label: "Prospectus and downloads", link: "/resources-downloads" },
    { label: "Blog", link: "/resources" },
  ];

  const dayActivities = [
    {
      title: "Live Lessons",
      activity: "Timetabled Classes",
      description:
        "Students join live lessons, interact with teachers and participate in classroom discussions.",
      points: [
        "Teacher-led lessons",
        "Questions and discussions",
        "Small-group interaction",
      ],
      icon: Monitor,
    },
    {
      title: "Between Lessons",
      activity: "Practice and Activities",
      description:
        "Students complete short practice tasks, reading activities and projects between live classes.",
      points: [
        "Practice assignments",
        "Reading and projects",
        "Independent learning activities",
      ],
      icon: BookOpen,
    },
    {
      title: "Assignments",
      activity: "Submission and Feedback",
      description:
        "Work is submitted through the learning platform and teachers provide feedback to help students improve.",
      points: ["Teacher feedback", "Areas for improvement", "Guided progress"],
      icon: ClipboardCheck,
    },
    {
      title: "Assessment",
      activity: "Progress Checks",
      description:
        "Teachers assess understanding through quizzes, written assignments and end-of-unit tests.",
      points: ["Quick quizzes", "Written work", "End-of-unit tests"],
      icon: CheckCircle2,
    },
    {
      title: "Progress Reporting",
      activity: "Reports and Meetings",
      description:
        "Parents receive progress reports and can connect with teachers through online parent–teacher meetings.",
      points: [
        "Progress reports",
        "Parent–teacher meetings",
        "Academic guidance",
      ],
      icon: MessageCircle,
    },
  ];

  const supportCards = [
    {
      title: "Onboarding Session",
      category: "Getting Started",
      description:
        "An onboarding session before the first day helps you and your child understand the learning platform and get ready for classes.",
      icon: GraduationCap,
    },
    {
      title: "Teacher and Learner Support",
      category: "Learning Support",
      description:
        "Learners receive academic guidance and support, while technical assistance is available for platform-related difficulties.",
      icon: Users,
    },
    {
      title: "Additional Needs Support",
      category: "Inclusive Learning",
      description:
        "Our inclusion team provides additional support for learners with additional educational needs.",
      icon: Heart,
    },
  ];

  const requirements = [
    { label: "A laptop or desktop computer", icon: Laptop },
    { label: "A working webcam", icon: Monitor },
    { label: "A headset or headphones with a microphone", icon: Headphones },
    { label: "A reliable internet connection", icon: Wifi },
    { label: "A quiet place to study", icon: BookOpen },
  ];

  const faqs = [
    {
      category: "Classes",
      question: "Are classes live or recorded?",
      answer: (
        <>
          Lessons are taught live by our teachers, allowing learners to
          participate in discussions, ask questions and interact with classmates.
          <span className="block mt-2 text-sm text-amber-700">
            [PLACEHOLDER: confirm whether recordings are available for revision.]
          </span>
        </>
      ),
    },
    {
      category: "School Hours",
      question: "How many hours a day is my child online?",
      answer: (
        <>
          <span className="text-amber-700">
            [PLACEHOLDER: confirm hours per day by learning stage.]
          </span>
        </>
      ),
    },
    {
      category: "Parent Involvement",
      question: "Does a parent need to be present?",
      answer:
        "For Early Years and early Primary, a parent or carer should be nearby for part of the day. Older students work more independently.",
    },
  ];

  const footerProgrammes = [
    { label: "Early Years", link: "/early-years" },
    { label: "British Primary", link: "/british-primary" },
    { label: "Indian Primary", link: "/primary" },
    { label: "Middle School", link: "/middle" },
    { label: "IGCSE", link: "/british-upper-secondary" },
    { label: "A Levels", link: "/british-advanced-levels" },
    { label: "NIOS Senior School", link: "/senior-school" },
  ];

  const footerAdmissions = [
    { label: "Fees 2027-28", link: "/fees" },
    { label: "How to apply", link: "/apply-now" },
    { label: "Class timings", link: "/batch-timings" },
    { label: "Refer a family", link: "/refer-a-parent" },
    { label: "FAQs", link: "/faq" },
  ];

  const footerSchool = [
    { label: "About us", link: "/about" },
    { label: "Our leaders", link: "/our-leaders" },
    { label: "Our values", link: "/values-and-ethos" },
    { label: "How it works", link: "/how-it-works" },
    { label: "Special education", link: "/special-education" },
    { label: "Contact", link: "/contact" },
  ];

  const linkButton = (to, children, primary = true) => (
    <Link
      to={to}
      className={`inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 rounded-full font-bold transition-all duration-300 hover:-translate-y-1 ${
        primary
          ? "bg-blue-600 text-white shadow-lg shadow-blue-200 hover:bg-blue-700"
          : "border-2 border-blue-600 text-blue-700 hover:bg-blue-600 hover:text-white"
      }`}
    >
      {children}
    </Link>
  );

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans overflow-hidden">
      {/* Announcement Bar */}
      <div className="bg-blue-950 text-white px-4 py-3 text-center text-sm">
        <span className="font-semibold">
          Admissions for 2027-28 are open.
        </span>{" "}
        Founding families save 25% when they enrol by 31 March 2027.{" "}
        <Link
          to="/fees"
          className="underline underline-offset-4 font-bold hover:text-yellow-300"
        >
          See fees and offers →
        </Link>
      </div>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-sky-100 to-blue-200 py-16 md:py-24 overflow-hidden">
        <div className="absolute top-10 left-0 w-64 h-64 bg-yellow-300/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-sm text-gray-600 mb-8">
            <Link to="/" className="hover:text-blue-700">
              Home
            </Link>{" "}
            <span className="mx-2">›</span> Online Learning{" "}
            <span className="mx-2">›</span>
            <span className="text-blue-700 font-semibold">
              How Online School Works
            </span>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur px-4 py-2 rounded-full text-blue-700 font-bold text-sm mb-6 shadow-sm">
                <Star size={16} className="text-yellow-500 fill-yellow-500" />
                How Online School Works
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-blue-950 leading-tight mb-6">
                How Online School Works at{" "}
                <span className="text-blue-600">Edulectual K12</span>
              </h1>

              <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8">
                Online school at Edulectual K12 works much like a good school
                day, only your child logs in from home instead of travelling to
                a campus. There is a fixed timetable, a class, a teacher who
                knows your child and a clear plan for each term. This page
                explains what happens day to day.
              </p>

              <div className="flex flex-wrap gap-4">
                {linkButton(
                  "/apply-now#free-trial",
                  <>
                    Book a free 2-week trial <ArrowRight size={18} />
                  </>
                )}
                {linkButton("/apply-now#apply", "Apply for 2027-28", false)}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-blue-300 rounded-[3rem] rotate-6 opacity-30" />

              <div className="relative bg-white p-3 sm:p-5 rounded-[2.5rem] shadow-2xl">
                <img
                  src="/images/live-teacher.jpg"
                  alt="Students attending a live online lesson"
                  className="w-full h-[350px] sm:h-[450px] object-cover rounded-[2rem]"
                />

                <div className="absolute -left-4 sm:-left-8 top-12 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-pulse">
                  <div className="bg-pink-100 p-3 rounded-xl">
                    <Monitor className="text-pink-600" size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">
                      Live online classes
                    </p>
                    <p className="text-sm text-gray-500">
                      Nursery to Grade 12
                    </p>
                  </div>
                </div>

                <div className="absolute -right-4 sm:-right-8 bottom-12 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3">
                  <div className="bg-yellow-100 p-3 rounded-xl">
                    <Star className="text-yellow-600 fill-yellow-500" size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">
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

      {/* Live Classes */}
      <section className="py-16 md:py-20 bg-sky-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="absolute -top-5 -left-5 w-28 h-28 bg-yellow-200 rounded-full opacity-60" />
              <div className="relative bg-white p-4 rounded-3xl shadow-xl">
                <img
                  src="/images/robotics-group.jpg"
                  alt="Children working together on robotics projects"
                  className="w-full h-[350px] object-cover rounded-2xl"
                  loading="lazy"
                />
              </div>
            </div>

            <div>
              <span className="inline-block bg-blue-100 text-blue-700 font-bold text-sm px-4 py-2 rounded-full mb-4">
                A structured learning environment
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 mb-6">
                Live Classes with a Timetable
              </h2>

              <p className="text-gray-700 leading-relaxed mb-4">
                Classes are taught live by our teachers on the Edulectual K12
                learning platform. Your child joins at set times, takes part in
                discussion, answers questions and works with classmates in
                small groups.
              </p>

              <p className="text-gray-700 leading-relaxed mb-6">
                Timetables are arranged by region so lessons fall at sensible
                times in India, the Gulf, the UK, North America and Australia.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  "Live online lessons with teachers",
                  "Structured timetables and learning schedules",
                  "Interactive discussions and class participation",
                  "Small-group learning and collaboration",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm"
                  >
                    <CheckCircle2
                      className="text-blue-600 flex-shrink-0 mt-1"
                      size={20}
                    />
                    <span className="text-gray-700 text-sm font-medium">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-gray-700 leading-relaxed">
                Children follow a planned school timetable with regular lessons
                and activities, providing consistency and structure while
                learning from home.
                <span className="block mt-2 text-amber-700 text-sm">
                  [PLACEHOLDER: confirm daily hours per stage.]
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Day at School */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-emerald-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-block bg-green-100 text-green-700 font-bold text-sm px-4 py-2 rounded-full mb-4">
              Your child's learning journey
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 mb-4">
              What Happens During the School Day?
            </h2>

            <p className="text-gray-600 text-lg">
              A balance of live teaching, independent practice, assessment and
              ongoing feedback.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {dayActivities.map((activity, index) => {
              const Icon = activity.icon;

              return (
                <div
                  key={activity.title}
                  className="bg-white rounded-3xl p-6 md:p-8 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100"
                >
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 ${
                      index % 2 === 0
                        ? "bg-blue-100 text-blue-600"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    <Icon size={28} />
                  </div>

                  <h3 className="text-xl font-bold text-blue-950 mb-2">
                    {activity.title}
                  </h3>

                  <p className="text-blue-600 font-semibold text-sm mb-4">
                    {activity.activity}
                  </p>

                  <p className="text-gray-600 leading-relaxed mb-5">
                    {activity.description}
                  </p>

                  <ul className="space-y-3">
                    {activity.points.map((point, pointIndex) => (
                      <li
                        key={pointIndex}
                        className="flex items-start gap-3 text-sm text-gray-700"
                      >
                        <CheckCircle2
                          size={18}
                          className="text-green-500 flex-shrink-0 mt-0.5"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Assessments and Reports */}
      <section className="py-16 md:py-20 bg-yellow-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-lg">
            <div className="flex items-start gap-4 mb-6">
              <div className="bg-yellow-100 p-4 rounded-2xl">
                <ClipboardCheck className="text-yellow-700" size={30} />
              </div>
              <div>
                <h2 className="text-3xl font-extrabold text-blue-950 mb-3">
                  Assessment and Reports
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  Teachers check understanding through quick quizzes, written
                  work and end-of-unit tests. Parents receive progress reports{" "}
                  <span className="text-amber-700">
                    [PLACEHOLDER: confirm frequency]
                  </span>{" "}
                  and can meet teachers online through parent–teacher meetings.
                </p>
              </div>
            </div>

            <div className="bg-yellow-50 rounded-2xl p-6">
              <p className="text-gray-700 leading-relaxed">
                In Grades 9–12, students also prepare for Pearson Edexcel or
                NIOS examinations, depending on their chosen curriculum
                pathway.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Examinations */}
      <section className="py-16 md:py-20 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex bg-green-100 p-4 rounded-2xl mb-4">
              <GraduationCap size={32} className="text-green-700" />
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 mb-4">
              Exams and Qualifications
            </h2>

            <p className="text-gray-600">
              Students prepare for examinations through their selected
              curriculum and pathway.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-3xl p-8 shadow-lg border-t-4 border-blue-500">
              <div className="bg-blue-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-5">
                <Globe className="text-blue-700" size={28} />
              </div>

              <h3 className="text-2xl font-bold text-blue-950 mb-4">
                British Pathway
              </h3>

              <p className="text-gray-700 leading-relaxed">
                British pathway students sit International GCSE and
                International A Level exams at Pearson-approved examination
                centres. Examination entry fees are paid separately to the
                examination centre.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg border-t-4 border-green-500">
              <div className="bg-green-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-5">
                <BookOpen className="text-green-700" size={28} />
              </div>

              <h3 className="text-2xl font-bold text-blue-950 mb-4">
                Indian Pathway
              </h3>

              <p className="text-gray-700 leading-relaxed">
                Indian pathway students sit NIOS Secondary and Senior
                Secondary examinations at designated NIOS examination centres.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Support for Families */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block bg-pink-100 text-pink-700 font-bold text-sm px-4 py-2 rounded-full mb-4">
              We support the whole family
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 mb-4">
              Support for Families
            </h2>

            <p className="text-gray-600 text-lg">
              Starting online school is easier when you have the guidance and
              support you need.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {supportCards.map((card, index) => {
              const Icon = card.icon;

              return (
                <div
                  key={card.title}
                  className="bg-gradient-to-br from-white to-blue-50 border border-blue-100 rounded-3xl p-8 shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                      index === 0
                        ? "bg-yellow-100 text-yellow-700"
                        : index === 1
                          ? "bg-blue-100 text-blue-700"
                          : "bg-pink-100 text-pink-700"
                    }`}
                  >
                    <Icon size={28} />
                  </div>

                  <p className="text-blue-600 font-semibold text-sm mb-2">
                    {card.category}
                  </p>

                  <h3 className="text-xl font-bold text-blue-950 mb-4">
                    {card.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="max-w-4xl mx-auto mt-10 bg-pink-50 border border-pink-100 rounded-2xl p-6">
            <ul className="space-y-4">
              <li className="flex gap-3 items-start">
                <CheckCircle2
                  className="text-pink-600 flex-shrink-0 mt-1"
                  size={20}
                />
                <span className="text-gray-700">
                  A named class teacher or mentor for each learner{" "}
                  <span className="text-amber-700">
                    [PLACEHOLDER: confirm]
                  </span>
                  .
                </span>
              </li>

              <li className="flex gap-3 items-start">
                <CheckCircle2
                  className="text-pink-600 flex-shrink-0 mt-1"
                  size={20}
                />
                <span className="text-gray-700">
                  Learner support for technical issues.
                </span>
              </li>

              <li className="flex gap-3 items-start">
                <CheckCircle2
                  className="text-pink-600 flex-shrink-0 mt-1"
                  size={20}
                />
                <span className="text-gray-700">
                  Extra help for learners with additional needs through our
                  inclusion team.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Home Requirements */}
      <section className="py-16 md:py-20 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-5">
                  <Laptop size={32} className="text-blue-700" />
                </div>

                <h2 className="text-3xl font-extrabold text-blue-950 mb-6">
                  What You Need at Home
                </h2>

                <p className="text-gray-700 leading-relaxed mb-6">
                  Your child needs a few basic things to participate
                  comfortably in live online classes and complete schoolwork.
                </p>

                <Link
                  to="/essential-requirements"
                  className="inline-flex items-center gap-2 text-blue-700 font-bold hover:text-blue-900"
                >
                  View the full requirements checklist{" "}
                  <ArrowRight size={18} />
                </Link>
              </div>

              <div className="bg-blue-50 rounded-2xl p-6">
                <ul className="space-y-4">
                  {requirements.map((item, index) => {
                    const Icon = item.icon;

                    return (
                      <li
                        key={index}
                        className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm"
                      >
                        <div className="bg-blue-100 p-3 rounded-xl">
                          <Icon size={22} className="text-blue-700" />
                        </div>
                        <span className="text-gray-700 font-medium">
                          {item.label}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div>
              <span className="inline-block bg-yellow-100 text-yellow-700 font-bold text-sm px-4 py-2 rounded-full mb-4">
                <HelpCircle size={16} className="inline mr-2" />
                FAQ
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 mb-6">
                Frequently Asked Questions
              </h2>

              <p className="text-gray-600 mb-6">
                Still deciding? Explore more about learning online at
                Edulectual K12.
              </p>

              <div className="flex flex-wrap gap-3">
                {[
                  {
                    label: "Device and internet requirements",
                    link: "/essential-requirements",
                  },
                  { label: "Class timings by region", link: "/batch-timings" },
                  { label: "Our learning platform", link: "/features" },
                  {
                    label: "Support for additional needs",
                    link: "/special-education",
                  },
                  { label: "Apply for 2027-28", link: "/apply-now" },
                ].map((chip, index) => (
                  <Link
                    key={index}
                    to={chip.link}
                    className="bg-blue-50 text-blue-700 border border-blue-100 px-4 py-2 rounded-full text-sm font-semibold hover:bg-blue-600 hover:text-white transition-all"
                  >
                    {chip.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details
                  key={index}
                  className="group bg-gray-50 border border-gray-200 rounded-2xl p-6 open:bg-blue-50 open:border-blue-200 transition-all"
                  open={index === 0}
                >
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-bold text-gray-800">
                    <span>{faq.question}</span>
                    <span className="text-blue-600 text-xl group-open:rotate-45 transition-transform">
                      +
                    </span>
                  </summary>

                  <div className="mt-4 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Admissions CTA */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-blue-950 rounded-[2rem] p-8 md:p-14 shadow-2xl">
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-yellow-300 rounded-full opacity-20 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-blue-300 rounded-full opacity-20 blur-3xl" />

            <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-center">
              <div className="text-white">
                <div className="inline-block bg-white/20 backdrop-blur px-4 py-2 rounded-full text-sm font-bold mb-5">
                  Admissions 2027-28
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-6">
                  Admissions for 2027-28 Are Open
                </h2>

                <p className="text-blue-100 text-lg leading-relaxed mb-5">
                  Try a free 2-week trial class with our teachers, then apply
                  when you are ready. The{" "}
                  <span className="font-bold text-white">₹999</span> /{" "}
                  <span className="font-bold text-white">USD 12</span>{" "}
                  registration fee is waived during our launch.
                </p>

                <p className="text-blue-100 mb-8">
                  Annual fees from{" "}
                  <span className="font-bold text-white">₹71,000</span>{" "}
                  (India) /{" "}
                  <span className="font-bold text-white">USD 2,200</span>{" "}
                  (international families).
                </p>

                <div className="flex flex-wrap gap-4">
                  <Link
                    to="/apply-now#free-trial"
                    className="inline-flex items-center gap-2 bg-yellow-400 text-blue-950 px-6 sm:px-8 py-3 rounded-full font-bold hover:bg-yellow-300 transition-all"
                  >
                    Book a free 2-week trial <ArrowRight size={18} />
                  </Link>

                  <Link
                    to="/apply-now#apply"
                    className="inline-flex items-center justify-center border-2 border-white text-white px-6 sm:px-8 py-3 rounded-full font-bold hover:bg-white hover:text-blue-950 transition-all"
                  >
                    Apply for 2027-28
                  </Link>
                </div>

                <Link
                  to="/fees"
                  className="inline-block mt-6 text-white font-semibold underline underline-offset-4 hover:text-yellow-300"
                >
                  See full fees →
                </Link>
              </div>

              <div className="relative">
                <div className="absolute inset-0 bg-yellow-300 rounded-3xl rotate-3 opacity-20" />
                <img
                  src="/images/cta.jpg"
                  alt="A child joining an online class from home"
                  loading="lazy"
                  className="relative w-full h-[300px] md:h-[400px] object-cover rounded-3xl shadow-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-950 text-white pt-16 pb-28 md:pb-10">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 pb-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <Link
                to="/"
                className="inline-flex items-center gap-3 mb-5"
              >
                <div className="w-12 h-12 bg-yellow-400 rounded-xl flex items-center justify-center text-blue-950 font-extrabold text-xl">
                  E
                </div>
                <div>
                  <span className="block font-extrabold text-xl">
                    Edulectual K12
                  </span>
                  <span className="block text-xs tracking-widest text-blue-200">
                    ONLINE SCHOOL
                  </span>
                </div>
              </Link>

              <p className="text-blue-100 text-sm leading-relaxed">
                Edulectual K12 Online School is a fully online school for
                Nursery to Grade 12, teaching the Pearson Edexcel British
                pathway and the Indian curriculum with NIOS exams to families
                in India, the Gulf, the UK, North America and Australia.
              </p>
            </div>

            {/* Programmes */}
            <div>
              <h4 className="text-lg font-bold mb-5">Programmes</h4>
              <ul className="space-y-3 text-sm text-blue-100">
                {footerProgrammes.map((item, index) => (
                  <li key={index}>
                    <Link
                      to={item.link}
                      className="hover:text-yellow-300 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Admissions */}
            <div>
              <h4 className="text-lg font-bold mb-5">Admissions</h4>
              <ul className="space-y-3 text-sm text-blue-100">
                {footerAdmissions.map((item, index) => (
                  <li key={index}>
                    <Link
                      to={item.link}
                      className="hover:text-yellow-300 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* School */}
            <div>
              <h4 className="text-lg font-bold mb-5">School</h4>
              <ul className="space-y-3 text-sm text-blue-100">
                {footerSchool.map((item, index) => (
                  <li key={index}>
                    <Link
                      to={item.link}
                      className="hover:text-yellow-300 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-lg font-bold mb-5">Contact</h4>

              <ul className="space-y-3 text-sm text-blue-100">
                <li>
                  Phone (India):{" "}
                  <a
                    href="tel:+919811773207"
                    className="hover:text-yellow-300"
                  >
                    +91 98117 73207
                  </a>
                </li>

                <li>
                  Phone (USA):{" "}
                  <a
                    href="tel:+14254009246"
                    className="hover:text-yellow-300"
                  >
                    +1 (425) 400-9246
                  </a>
                </li>

                <li>
                  Email:{" "}
                  <a
                    href="mailto:farah@lmsathena.com"
                    className="hover:text-yellow-300 break-all"
                  >
                    farah@lmsathena.com
                  </a>
                </li>

                <li>
                  WhatsApp:{" "}
                  <a
                    href="https://wa.me/919811773207"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-yellow-300"
                  >
                    +91 98117 73207
                  </a>
                </li>

                <li>
                  India office: GF-20, Omaxe Square, Jasola District Centre,
                  New Delhi – 110025
                </li>

                <li>USA office: 600 1st Ave, Seattle, WA 98104</li>
              </ul>

              <p className="text-blue-200 text-xs mt-4 leading-relaxed">
                Edulectual K12 is a fully online school. Our offices handle
                administration only.
              </p>

              {/* Social Links */}
              <div className="mt-6">
                <h4 className="font-bold mb-3">Follow us</h4>

                <div className="flex gap-3">
                  <a
                    href="https://www.youtube.com/@edulectualk12"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Edulectual K12 on YouTube"
                    className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-red-600 transition-colors"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="currentColor"
                    >
                      <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15.1V8.9L15.5 12z" />
                    </svg>
                  </a>

                  <a
                    href="https://www.linkedin.com/company/edulectual-k12/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Edulectual K12 on LinkedIn"
                    className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-blue-500 transition-colors"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="currentColor"
                    >
                      <path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1-.02-5zM3 9.75h4v11.5H3zM9.5 9.75h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1v5.85h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75v5.29h-4z" />
                    </svg>
                  </a>
                </div>

                <p className="text-blue-200 text-xs mt-3">
                  Instagram, X and Facebook links coming soon.
                  <span className="block">
                    [PLACEHOLDER: social media URLs]
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="border-t border-blue-800 pt-6 flex flex-col gap-4 text-xs text-blue-200">
            <p>
              © 2026 Edulectual K12 Online School. All rights reserved. ·
              Privacy <span className="text-yellow-300">[PLACEHOLDER: link]</span>{" "}
              · Terms <span className="text-yellow-300">[PLACEHOLDER: link]</span>{" "}
              · Refunds{" "}
              <span className="text-yellow-300">[PLACEHOLDER: link]</span> ·
              Safeguarding{" "}
              <span className="text-yellow-300">[PLACEHOLDER: link]</span>
            </p>

            <p>
              Pearson Edexcel and NIOS qualifications are awarded by those
              organisations.{" "}
              <span className="text-yellow-300">
                [PLACEHOLDER: registered legal entity name]
              </span>
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/95 backdrop-blur-md border-t border-gray-200 p-3 flex gap-3 shadow-2xl">
        <Link
          to="/apply-now#apply"
          className="flex-1 text-center border-2 border-blue-600 text-blue-700 rounded-full py-3 text-sm font-bold"
        >
          Apply 2027-28
        </Link>

        <Link
          to="/apply-now#free-trial"
          className="flex-1 text-center bg-blue-600 text-white rounded-full py-3 text-sm font-bold"
        >
          Free 2-week trial
        </Link>
      </div>
    </div>
  );
}